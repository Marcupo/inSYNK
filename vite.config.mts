import {
  defineConfig,
  type ConfigEnv,
  type PluginOption,
  type UserConfig,
} from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import tailwindcss from "@tailwindcss/vite";
import type { ViteReactSSGOptions } from "vite-react-ssg";

export default defineConfig(async (_env: ConfigEnv) => {
  const { default: sitemap } = await import("vite-plugin-sitemap");

  const tailwindPlugins = tailwindcss();

  const plugins: PluginOption[] = [
    ...tailwindPlugins,
    react({
      babel: {
        plugins: ["babel-plugin-react-compiler"],
      },
    }),
    VitePWA({
      registerType: "autoUpdate",
      manifest: false,
      includeAssets: [
        "favicon.ico",
        "robots.txt",
        "og-image.jpg",
        "icons/icon-48x48.png",
        "icons/icon-72x72.png",
        "icons/icon-128x128.png",
        "icons/icon-192x192.png",
        "icons/icon-384x384.png",
        "icons/icon-512x512.png",
        "icons/maskable-icon-48x48.png",
        "icons/maskable-icon-72x72.png",
        "icons/maskable-icon-128x128.png",
        "icons/maskable-icon-192x192.png",
        "icons/maskable-icon-384x384.png",
        "icons/maskable-icon-512x512.png",
        "manifest-fr.webmanifest",
        "manifest-en.webmanifest",
      ],
      workbox: {
        globPatterns: [
          "**/*.{js,css,html,png,jpg,jpeg,svg,webmanifest,webp}",
        ],
        globIgnores: ["**/404/index.html"],
      },
    }),
    sitemap({
      hostname: "https://insynk.ch",
      dynamicRoutes: [
        "/fr",
        "/fr/a-propos",
        "/fr/evenements",
        "/fr/contact",
        "/en",
        "/en/about",
        "/en/events",
        "/en/contact",
      ],
      exclude: ["/"],
      changefreq: "weekly",
      priority: 1,
      generateRobotsTxt: false,
    }),
  ];

  const ssgOptions: ViteReactSSGOptions = {
    dirStyle: "nested",
    entry: "src/main.tsx",
    includedRoutes: (paths) => [...paths, "/404"],
  };

  const config = {
    plugins,
    resolve: {
      alias: {
        "@": `${__dirname}/src`,
      },
    },
    server: {
      port: 3000,
    },
    preview: {
      port: 3000,
    },
    ssr: {
      noExternal: ["react-icons"],
    },
    ssgOptions,
    build: {
      minify: "terser",
      target: "es2020",
      cssTarget: "chrome61",
      sourcemap: false,
      reportCompressedSize: true,
      chunkSizeWarningLimit: 600,
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ["console.info", "console.debug"],
          passes: 3,
        },
        format: {
          comments: false,
        },
      },
    },
  } satisfies UserConfig & { ssgOptions: ViteReactSSGOptions };

  return config;
});
