const MANIFEST_RE = /static-loader-data-manifest-[\w-]+\.json$/i;
const RELOAD_FLAG = "__VITE_REACT_SSG_MANIFEST_RELOAD__";

(function install() {
  if (typeof window === "undefined") return;
  if (window.__manifestFetchGuardInstalled) return;
  window.__manifestFetchGuardInstalled = true;

  const orig = window.fetch.bind(window);
  const once = () => {
    if (!window.sessionStorage.getItem(RELOAD_FLAG)) {
      window.sessionStorage.setItem(RELOAD_FLAG, "1");
      window.location.reload(); // Rechargement de la page pour appliquer le correctif
      return true;
    }
    return false;
  };

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url =
      typeof input === "string"
        ? input
        : input instanceof Request
          ? input.url
          : input.toString();

    const isManifest = MANIFEST_RE.test(url);

    try {
      const resp = await orig(input, init);
      if (!isManifest) return resp;

      const ct = (resp.headers.get("content-type") || "").toLowerCase();
      // Si le type n'est pas JSON, analyse du corps de la réponse pour détecter du HTML
      if (!ct.includes("json")) {
        const txt = await resp
          .clone()
          .text()
          .catch(() => "");
        const looksHTML = /^\s*<!doctype html|^\s*<html/i.test(txt);
        if (looksHTML && once()) {
          // Renvoi d'un JSON vide pour prévenir les erreurs de parsing durant le rechargement
          return new Response("{}", {
            status: 200,
            headers: { "content-type": "application/json" },
          });
        }
      }
      sessionStorage.removeItem(RELOAD_FLAG);
      return resp;
    } catch (e) {
      if (isManifest && once()) {
        return new Response("{}", {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }
      throw e;
    }
  };
})();
