import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import https from "https";
import http from "http";
import crypto from "crypto";
import { exec } from "child_process";
import { parse, format, isValid, startOfDay, differenceInCalendarDays } from "date-fns";
import slugify from "slugify";
import sharp from "sharp";

// =======================
// Config de base
// =======================
dotenv.config();

const API_URL = "https://sheetdb.io/api/v1/98ac17xpib6rg?sheet=api";
const TOKEN = process.env.BEARER_TOKEN;

if (!TOKEN) {
  console.error("❌ BEARER_TOKEN manquant dans .env");
  process.exit(1);
}

const DATA_DIR = "./src/data";
const CACHE_DIR = "./cache";
const IMAGES_DIR = "./public/images";
const LOGS_DIR = "./logs";

const DATE_FORMATS = [
  "dd/MM/yyyy HH:mm:ss",
  "dd/MM/yyyy HH:mm",
  "dd/MM/yyyy",
  "yyyy-MM-dd HH:mm:ss",
  "yyyy-MM-dd HH:mm",
  "yyyy-MM-dd",
];

const REQUEST_HEADERS = {
  "User-Agent": "Mozilla/5.0",
  Accept: "image/*,*/*;q=0.8",
};
const REQUEST_TIMEOUT_MS = 15000;

// =======================
// Utilitaires communs
// =======================
const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};
ensureDir(CACHE_DIR);
ensureDir(`${CACHE_DIR}/images/members`);
ensureDir(`${CACHE_DIR}/images/events`);
ensureDir(IMAGES_DIR);
ensureDir(`${IMAGES_DIR}/members`);
ensureDir(`${IMAGES_DIR}/events`);
ensureDir(LOGS_DIR);

const IMAGE_VARIANTS = {
  member: {
    baseDir: path.join(IMAGES_DIR, "members"),
    defaultDir: "640",
    variants: [
      { dir: "320", width: 320 },
      { dir: "640", width: 640 }, //Largeur max 591px/1182px(x2) ; hauteur max 320px/640px(x2)
    ],
  },
  event: {
    baseDir: path.join(IMAGES_DIR, "events"),
    defaultDir: "1440x320",
    variants: [
      {
        dir: "720x320",
        width: 720,
        height: 320,
        fit: "cover",
        position: "center",
        allowEnlarge: true,
      },
      {
        dir: "1440x640",
        width: 1440,
        height: 640,
        fit: "cover",
        position: "center",
        allowEnlarge: true,
      },
    ],
  },
};

for (const cfg of Object.values(IMAGE_VARIANTS)) {
  ensureDir(cfg.baseDir);
  for (const variant of cfg.variants) {
    ensureDir(path.join(cfg.baseDir, variant.dir));
  }
}

const getDefaultVariantPath = (kind, fileName) => {
  const cfg = IMAGE_VARIANTS[kind];
  if (!cfg) return path.join(IMAGES_DIR, kind, fileName);
  return path.join(cfg.baseDir, cfg.defaultDir, fileName);
};

const tsForFile = (d = new Date()) => {
  const pad = (n) => String(n).padStart(2, "0");
  const y = d.getFullYear();
  const m = pad(d.getMonth() + 1);
  const day = pad(d.getDate());
  const hh = pad(d.getHours());
  const mm = pad(d.getMinutes());
  const ss = pad(d.getSeconds());
  return `${y}-${m}-${day}_${hh}-${mm}-${ss}`;
};

const EXEC_TS = new Date();
const EXEC_TS_DAY = startOfDay(EXEC_TS);
const EXEC_TS_FILE = tsForFile(EXEC_TS);
const LOG_FILE = path.join(LOGS_DIR, `run-${EXEC_TS_FILE}.log`);
const API_LAST_FILE = path.join(LOGS_DIR, "api-last.json");
const API_TS_FILE = path.join(LOGS_DIR, `api-${EXEC_TS_FILE}.json`);

const logStream = fs.createWriteStream(LOG_FILE, { flags: "a" });
const patchConsole = () => {
  const mkWriter =
    (orig) =>
    (...args) => {
      const stamp = new Date().toISOString();
      const serialized = args
        .map((a) => {
          if (a instanceof Error) return a.stack || a.message;
          if (typeof a === "string") return a;
          try {
            return JSON.stringify(a, null, 2);
          } catch {
            return String(a);
          }
        })
        .join(" ");
      logStream.write(`[${stamp}] ${serialized}\n`);
      orig(...args);
    };
  console.log = mkWriter(console.log.bind(console));
  console.info = mkWriter(console.info.bind(console));
  console.warn = mkWriter(console.warn.bind(console));
  console.error = mkWriter(console.error.bind(console));
};
patchConsole();

const logStartHeader = () => {
  const localStr = EXEC_TS.toLocaleString("fr-CH", {
    dateStyle: "full",
    timeStyle: "medium",
  });
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("🚀 DÉMARRAGE SCRIPT", localStr);
  console.log("📁 Log fichier :", LOG_FILE);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
};
logStartHeader();

const hash = (str) => crypto.createHash("sha256").update(str).digest("hex");
const slug = (str) => slugify(str ?? "", { lower: true, strict: true });
const saveJson = (targetPath, data) => {
  try {
    fs.writeFileSync(targetPath, JSON.stringify(data, null, 2));
    console.log(
      `💾 JSON écrit: ${targetPath} (${Array.isArray(data) ? data.length : "obj"} items)`
    );
  } catch (err) {
    console.error(`❌ Échec d'écriture JSON ${targetPath}:`, err.message);
    throw err;
  }
};

const getStream = (url) => (url?.startsWith("https") ? https : http);
const looksLikeUrl = (s) =>
  typeof s === "string" && /^https?:\/\/[^\s]+$/i.test(s);

const hasChanged = (data, name) => {
  const newHash = hash(JSON.stringify(data));
  const hashPath = `${CACHE_DIR}/${name}.hash`;
  const prevHash = fs.existsSync(hashPath)
    ? fs.readFileSync(hashPath, "utf-8")
    : "";
  const changed = newHash !== prevHash;
  if (changed) fs.writeFileSync(hashPath, newHash);
  console.log(
    changed
      ? `🔄 Changement détecté pour ${name}.json`
      : `✅ Aucun changement pour ${name}.json`
  );
  return changed;
};

// Normalisation défensive des objets issus de l’API
const normalizeKeys = (obj) =>
  Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [
      k.trim(),
      typeof v === "string" ? v.trim() : v,
    ])
  );

// =======================
// Parsing dates robuste
// =======================
function parseDateVerbose(raw, ctx = {}) {
  const original = (raw ?? "").toString().trim();

  // Écarter clairement les cellules d’erreur feuille et vides
  if (!original || /^#REF!?$/i.test(original)) {
    console.warn(`⚠️ Date vide/REF:`, { ...ctx, value: original });
    return new Date("Invalid");
  }

  for (const fmt of DATE_FORMATS) {
    try {
      const d = parse(original, fmt, new Date());
      if (isValid(d)) return d;
    } catch {
      /* ignore */
    }
  }
  const native = new Date(original);
  if (isValid(native)) return native;

  console.error(`⛔ Date invalide: "${original}"`, ctx);
  return native; // Invalid Date
}

// =======================
// Téléchargement images
// =======================
const downloadImageIfChanged = (url, destPath, cacheBase, ctx = {}) =>
  new Promise((resolve) => {
    const finish = (result) => {
      downloadImageIfChanged._busy?.delete(destPath);
      resolve(result);
    };

    if (!looksLikeUrl(url)) {
      console.log(`⏭️ Image ignorée: URL invalide/manquante`, { ...ctx, url });
      return finish({ changed: false, reason: "no-url" });
    }

    // Éviter les téléchargements doublons sur le même dest
    if (downloadImageIfChanged._busy?.has(destPath)) {
      return finish({ changed: false, reason: "dedup-dest" });
    }
    downloadImageIfChanged._busy = downloadImageIfChanged._busy || new Set();
    downloadImageIfChanged._busy.add(destPath);

    console.log(`🔍 Téléchargement: ${url} -> ${destPath}`);
    const req = getStream(url).get(url, { headers: REQUEST_HEADERS }, (res) => {
      res.setTimeout?.(REQUEST_TIMEOUT_MS, () => {
        console.error(`❌ Timeout (${REQUEST_TIMEOUT_MS}ms) pour ${url}`, ctx);
        res.destroy(new Error("timeout"));
      });

      if (res.statusCode !== 200) {
        console.error(`❌ HTTP ${res.statusCode} pour ${url}`, ctx);
        return finish({ changed: false, reason: `http-${res.statusCode}` });
      }

      const ct = (res.headers["content-type"] || "").toLowerCase();
      if (!ct.startsWith("image/")) {
        console.error(
          `❌ Contenu non-image (${ct || "inconnu"}) pour ${url}`,
          ctx
        );
        return finish({ changed: false, reason: "non-image" });
      }

      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", async () => {
        try {
          const buffer = Buffer.concat(chunks);
          const hashPath = `${cacheBase}.hash`;
          const currentHash = hash(buffer);
          const oldHash = fs.existsSync(hashPath)
            ? fs.readFileSync(hashPath, "utf-8")
            : "";

          const config = IMAGE_VARIANTS[ctx.kind];
          const fileName = path.basename(destPath);
          const targets = config
            ? config.variants.map((variant) => ({
                path: path.join(config.baseDir, variant.dir, fileName),
                width: variant.width,
                height: variant.height,
                fit: variant.fit,
                position: variant.position,
                allowEnlarge: variant.allowEnlarge,
              }))
            : [{ path: destPath }];

          const allVariantsPresent = targets
            .map((t) => t.path)
            .every((p) => fs.existsSync(p));

          if (currentHash === oldHash && allVariantsPresent) {
            if (config) {
              const legacyPath = path.join(config.baseDir, fileName);
              if (fs.existsSync(legacyPath)) {
                try {
                  fs.unlinkSync(legacyPath);
                } catch {}
              }
            }
            console.log(`✅ Image inchangée: ${fileName}`);
            return finish({ changed: false, reason: "same-hash" });
          }

          try {
            await Promise.all(
              targets.map(async (target) => {
                ensureDir(path.dirname(target.path));
                let pipeline = sharp(buffer);
                if (target.width || target.height) {
                  pipeline = pipeline.resize({
                    width: target.width,
                    height: target.height,
                    fit: target.fit || "inside",
                    position: target.position || "center",
                    withoutEnlargement: !(target.allowEnlarge === true),
                  });
                }
                await pipeline
                  .webp({ quality: 85, effort: 6 })
                  .toFile(target.path);
              })
            );

            if (config) {
              const legacyPath = path.join(config.baseDir, fileName);
              if (fs.existsSync(legacyPath)) {
                try {
                  fs.unlinkSync(legacyPath);
                } catch {}
              }
            }

            fs.writeFileSync(hashPath, currentHash);
            console.log(
              `🖼️ Image WebP OK: ${fileName} (${targets.length} variantes)`
            );
            return finish({ changed: true, reason: "converted-webp" });
          } catch (conversionError) {
            console.error(
              `❌ Conversion WebP échouée (${fileName}):`,
              conversionError.message
            );
            for (const target of targets) {
              try {
                if (fs.existsSync(target.path)) fs.unlinkSync(target.path);
              } catch {}
            }
            return finish({ changed: false, reason: "conversion-failed" });
          }
        } catch (e) {
          console.error(`❌ Erreur post-téléchargement (${url}):`, e.message);
          return finish({ changed: false, reason: "write-failed" });
        }
      });
    });

    req.on("error", (err) => {
      console.error(`❌ Erreur réseau: ${url}`, err.message);
      finish({ changed: false, reason: "network-error" });
    });
    req.setTimeout?.(REQUEST_TIMEOUT_MS, () => {
      console.error(
        `❌ Timeout requête (${REQUEST_TIMEOUT_MS}ms) pour ${url}`,
        ctx
      );
      req.destroy(new Error("timeout"));
    });
  });

// =======================
// Récupération API
// =======================
console.log("📡 Récupération des données depuis SheetDB…");
let apiFetchFailed = false;

https
  .get(API_URL, { headers: { Authorization: `Bearer ${TOKEN}` } }, (res) => {
    if (res.statusCode !== 200) {
      console.error(
        `❌ Erreur API: Statut ${res.statusCode}. Réponse brute suivra dans le log`
      );
      let errorData = "";
      res.on("data", (chunk) => (errorData += chunk));
      res.on("end", () => {
        try {
          fs.writeFileSync(API_LAST_FILE, errorData);
          fs.writeFileSync(API_TS_FILE, errorData);
          console.log(
            `🧾 API (erreur) sauvegardée: ${API_LAST_FILE} et ${API_TS_FILE}`
          );
        } catch (e) {
          console.error(
            "❌ Échec de sauvegarde du dump API (erreur):",
            e.message
          );
        }
        apiFetchFailed = true;
      });
      return;
    }

    let raw = "";
    res.on("data", (chunk) => (raw += chunk));
    res.on("end", async () => {
      try {
        // Sauvegarde systématique du dernier call API
        try {
          fs.writeFileSync(API_LAST_FILE, raw);
          fs.writeFileSync(API_TS_FILE, raw);
          console.log(`🧾 API sauvegardée: ${API_LAST_FILE} et ${API_TS_FILE}`);
        } catch (e) {
          console.error("❌ Échec de sauvegarde du dump API:", e.message);
        }
        if (apiFetchFailed) {
          console.error(
            "❌ API fetch failed précédemment, arrêt du traitement."
          );
          return;
        }

        let parsedData;
        try {
          parsedData = JSON.parse(raw);
        } catch (parseError) {
          console.error("❌ Erreur de parsing JSON:", parseError.message);
          console.warn(
            "⚠️ Aperçu JSON (début):",
            raw.slice(0, 800) + (raw.length > 800 ? "…(tronc.)" : "")
          );
          return;
        }
        if (!Array.isArray(parsedData)) {
          console.warn(
            "⚠️ L'API n'a pas renvoyé un tableau. Voir dump dans /logs."
          );
          return;
        }

        // Normalisation défensive
        const rows = parsedData.map(normalizeKeys);

        const json = rows.filter((e) => e?.name || e?.title);
        console.log(`✅ ${json.length} lignes valides reçues.`);

        // ===== MEMBERS =====
        const members = json
          .filter((e, idx) => {
            const ok = e?.name && e?.instagram;
            if (!ok) {
              console.log(
                `ℹ️ Membre ignoré (#${idx}): manque "name" ou "instagram" —`,
                { name: e?.name, instagram: e?.instagram }
              );
            }
            return ok;
          })
          .map((e) => ({
            name: e.name,
            instagram: e.instagram,
            joined: e.Joined ?? null,
            style: { fr: e.StyleTag_fr ?? null, en: e.StyleTag_en ?? null },
            image: `${e.instagram}.webp`,
          }));

        // ===== EVENTS =====
        const eventsRaw = json.filter((e) => !!e?.title && !!e?.date);
        console.log(
          `🧪 Parsing des dates pour ${eventsRaw.length} événements...`
        );

        const events = eventsRaw
          .map((e, idx) => {
            const parsedDate = parseDateVerbose(e.date, {
              idx,
              title: e.title,
            });
            if (!isValid(parsedDate)) {
              console.error(
                `⛔ Événement ignoré (date invalide) #${idx} "${e.title}" — valeur brute: ${e.date}`
              );
              return null;
            }

            let fullTime = "00:00";
            try {
              fullTime = format(parsedDate, "HH:mm");
            } catch (err) {
              console.error(
                `❌ format(HH:mm) a échoué (#${idx} "${e.title}")`,
                err.message
              );
            }
            const time = fullTime !== "00:00" ? fullTime : undefined;

            let dateOut = null;
            try {
              dateOut = format(parsedDate, "yyyy-MM-dd");
            } catch (err) {
              console.error(
                `❌ format(yyyy-MM-dd) a échoué (#${idx} "${e.title}")`,
                err.message
              );
              return null;
            }

            const isPassed = differenceInCalendarDays(EXEC_TS_DAY, startOfDay(parsedDate)) >= 1;

            // LOG DEBUG pour voir pourquoi un event est passed ou non
            console.log(`📅 Event "${e.title}": date=${dateOut}, today=${format(EXEC_TS_DAY, "yyyy-MM-dd")}, diffDays=${differenceInCalendarDays(EXEC_TS_DAY, startOfDay(parsedDate))}, passed=${isPassed}`);

            return {
              title: e.title,
              date: dateOut,
              time,
              location: e.location ?? null,
              description: {
                fr: e.description_fr ?? null,
                en: e.description_en ?? null,
              },
              link: e.link ?? null,
              image: `${slug(`${e.title}-${dateOut}`)}.webp`, // 🔒 inclut la date pour éviter les collisions
              type: e.type ?? null,
              passed: isPassed,
              _rawDate: e.date,
            };
          })
          .filter(Boolean);

        const events2 = events.map((ev) => {
          const row = json.find((r) => {
            if (!r?.title || !r?.date) return false;
            const parsed = parseDateVerbose(r.date, { title: r.title });
            if (!isValid(parsed)) return false;
            const yyyyMMdd = format(parsed, "yyyy-MM-dd");
            return r.title === ev.title && yyyyMMdd === ev.date;
          });
          return { ...ev, type2: row?.type2 ?? null };
        });

        const membersChanged = hasChanged(members, "members");
        const eventsChanged = hasChanged(events2, "events");

        ensureDir(DATA_DIR);
        saveJson(`${DATA_DIR}/members.json`, members);
        saveJson(`${DATA_DIR}/events.json`, events2);

        // ===== IMAGES =====
        const downloads = [];
        let plannedMemberImages = 0;
        let plannedEventImages = 0;

        // map pour dédupliquer par chemin cible
        const plannedByDest = new Set();

        for (const m of members) {
          const row = json.find((e) => e.instagram === m.instagram);
          const url =
            row?.memberImageUrl ||
            row?.memberimageUrl ||
            row?.member_image_url ||
            null;
          const dest = getDefaultVariantPath("member", m.image);
          const cache = `${CACHE_DIR}/images/members/${m.image}`;
          plannedMemberImages++;

          if (!plannedByDest.has(dest)) {
            plannedByDest.add(dest);
            downloads.push(
              downloadImageIfChanged(url, dest, cache, {
                kind: "member",
                instagram: m.instagram,
              })
            );
          }
        }

        for (const ev of events2) {
          const row = json.find((r) => {
            if (!r?.title || !r?.date) return false;
            const parsed = parseDateVerbose(r.date, { title: r.title });
            if (!isValid(parsed)) return false;
            const yyyyMMdd = format(parsed, "yyyy-MM-dd");
            return r.title === ev.title && yyyyMMdd === ev.date;
          });

          const url = row?.imageUrl || row?.eventImageUrl || null;
          const dest = getDefaultVariantPath("event", ev.image);
          const cache = `${CACHE_DIR}/images/events/${ev.image}`;
          plannedEventImages++;

          if (!plannedByDest.has(dest)) {
            plannedByDest.add(dest);
            downloads.push(
              downloadImageIfChanged(url, dest, cache, {
                kind: "event",
                title: ev.title,
                date: ev.date,
              })
            );
          }
        }

        const results = await Promise.all(downloads);
        const imagesChanged = results.some((r) => r?.changed);

        const imgSummary = results.reduce(
          (acc, r) => {
            if (!r) return acc;
            acc.total++;
            r.changed ? acc.changed++ : acc.unchanged++;
            if (!r.changed)
              acc.reasons[r.reason] = (acc.reasons[r.reason] || 0) + 1;
            return acc;
          },
          { total: 0, changed: 0, unchanged: 0, reasons: {} }
        );

        console.log(
          `📸 Images — prévues: ${plannedMemberImages + plannedEventImages} ` +
            `(membres:${plannedMemberImages}, events:${plannedEventImages}) | ` +
            `téléchargées/maj: ${imgSummary.changed}, inchangées: ${imgSummary.unchanged}`
        );
        if (Object.keys(imgSummary.reasons).length) {
          console.log(
            "ℹ️ Raisons d'absence de changement:",
            imgSummary.reasons
          );
        }

        // ===== BUILD =====
        if (membersChanged || eventsChanged || imagesChanged) {
          console.log("🚀 Lancement du build…");
          exec("npm run build", (err, stdout, stderr) => {
            if (stdout) console.log("📦 build stdout:\n" + stdout);
            if (stderr) console.log("⚠️ build stderr:\n" + stderr);
            if (err) {
              console.error("❌ Build échoué:", err.message);
              return;
            }
            console.log("✅ Build terminé");
          });
        } else {
          console.log("✅ Rien à mettre à jour. Build ignoré.");
        }

        // ===== RECAP =====
        console.log("———— RÉCAP ————");
        console.log(
          `👥 Members: ${members.length} (changed:${membersChanged})`
        );
        console.log(`🎪 Events: ${events.length} (changed:${eventsChanged})`);
        console.log(
          `🖼️ Images modifiées: ${imgSummary.changed} / ${imgSummary.total} (trigger build: ${imagesChanged})`
        );
        console.log("———— FIN ————");
      } catch (err) {
        console.error(
          "❌ Erreur lors du traitement des données / images / build:",
          err.message
        );
        console.error(err.stack);
      } finally {
        console.log("🏁 Fin d’exécution —", new Date().toISOString());
      }
    });
  })
  .on("error", (err) => {
    console.error("❌ Erreur de la requête HTTPS principale:", err.message);
    apiFetchFailed = true;
  });

// Flush final
process.on("beforeExit", () => {
  try {
    logStream.write(`[${new Date().toISOString()}] (beforeExit) flush log\n`);
    logStream.end();
  } catch {}
});
