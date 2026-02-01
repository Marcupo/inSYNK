import Header from "./Header";
import Footer from "./Footer";
import { Outlet, ScrollRestoration } from "react-router-dom";
import GroupJsonLd from "./GroupJsonLd";
import { Suspense } from "react";
import { useLang } from "@/hooks/useLang";
import type { Lang } from "@/helpers/pathTranslations";
import LoaderFallback from "./LoaderFallback";
import { Head } from "vite-react-ssg";
import { ThemeProvider } from "../context/ThemeContext";
import SkipToContentLink from "./SkipToContentLink";

const manifestMap: Record<Lang, string> = {
  fr: "/manifest-fr.webmanifest",
  en: "/manifest-en.webmanifest",
};

export default function Layout() {
  const lang = useLang();
  const manifestHref = manifestMap[lang] ?? manifestMap.fr;
  const skipTargetId = "main-content";

  return (
    <>
      <Head>
        <html lang={lang} />
        <link rel="manifest" href={manifestHref} key={manifestHref} />
      </Head>
      <ThemeProvider>
        <SkipToContentLink targetId={skipTargetId} />

        <GroupJsonLd />

        <ScrollRestoration />

        <Suspense fallback={<LoaderFallback />}>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main
              id={skipTargetId}
              tabIndex={-1}
              aria-labelledby="page-title"
              className="flex-grow"
            >
              <Outlet />
            </main>
            <Footer />
          </div>
        </Suspense>
      </ThemeProvider>
    </>
  );
}
