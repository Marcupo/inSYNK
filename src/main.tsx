import "./ssgManifestGuard";
import "./i18n";
import { lazy } from "react";
import { ViteReactSSG } from "vite-react-ssg";
import type { RouteRecord } from "vite-react-ssg";
import { registerSW } from "virtual:pwa-register";

import i18n from "i18next";
import { getLangFromPath } from "@/helpers/pathTranslations";
import Layout from "./components/Layout";
import { RootRedirect } from "./components/RootRedirect";

// Chargement différé (Lazy loading) des pages pour l'optimisation du bundle initial
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Events = lazy(() => import("./pages/Events"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/404"));

// Suppression des erreurs d'hydratation React (#418) bénignes en production
if (import.meta.env.PROD && typeof window !== "undefined") {
  const shouldIgnore = (err: unknown) => {
    const msg =
      err instanceof Error
        ? err.message
        : typeof err === "string"
        ? err
        : String(err);
    return (
      msg.includes("Minified React error #418") ||
      msg.includes("Hydration failed") ||
      msg.includes("did not match what was rendered on the server")
    );
  };

  // 1. Interception de reportError
  const origReportError = window.reportError?.bind(window);
  window.reportError = (e: unknown) => {
    if (!shouldIgnore(e)) origReportError?.(e);
  };

  // 2. Blocage des erreurs globales
  window.addEventListener("error", (ev) => {
    if (shouldIgnore(ev.error || ev.message)) {
      ev.preventDefault();
      return false;
    }
  });

  window.addEventListener("unhandledrejection", (ev) => {
    if (shouldIgnore(ev.reason)) {
      ev.preventDefault();
      return false;
    }
  });

  // 3. Filtrage de console.error
  const origConsoleError = console.error.bind(console);
  console.error = (...args: unknown[]) => {
    if (args.some((a) => typeof a === "string" && shouldIgnore(a))) return;
    origConsoleError(...args);
  };
}

// Définition des routes statiques pour la génération SSG
const routes: RouteRecord[] = [
  { path: "/", element: <RootRedirect /> },
  {
    path: "/fr",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "a-propos", element: <About /> },
      { path: "evenements", element: <Events /> },
      { path: "contact", element: <Contact /> },
    ],
  },
  {
    path: "/en",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "events", element: <Events /> },
      { path: "contact", element: <Contact /> },
    ],
  },
  { path: "*", element: <NotFound /> },
];

// Export de createRoot pour le rendu via vite-react-ssg
export const createRoot = ViteReactSSG(
  {
    routes,
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  },
  ({ router, isClient, routePath }) => {
    const url = isClient ? router!.state.location.pathname : routePath || "/";
    
    // Changement de langue uniquement si présent dans l'URL, sinon délégation à la détection automatique
    const [, potentialLang] = url.split("/");
    if (potentialLang === "fr" || potentialLang === "en") {
      const lang = getLangFromPath(url);
      if (i18n.language !== lang) {
        i18n.changeLanguage(lang);
      }
    }

    if (isClient) {
      // Désenregistrement des Service Workers en développement pour éviter les conflits de cache
      if (import.meta.env.DEV && "serviceWorker" in navigator) {
        navigator.serviceWorker.getRegistrations().then((registrations) => {
          for (const registration of registrations) {
            registration.unregister();
          }
        });
      } else {
        // Activation du Service Worker PWA en production
        registerSW({ onNeedRefresh() {}, onOfflineReady() {} });
      }
    }
  }
);
