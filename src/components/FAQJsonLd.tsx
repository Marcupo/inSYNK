import faqData from "../data/faq.json";
import { useLang } from "@/hooks/useLang";

export default function FAQJsonLd() {
  const lang = useLang();
  const faq = faqData[lang] ?? faqData["fr"];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>;
}
