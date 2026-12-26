import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Includes } from "@/components/Includes";
import { MobileCta } from "@/components/MobileCta";
import { Offer } from "@/components/Offer";
import { SalesTools } from "@/components/SalesTools";
import { Templates } from "@/components/Templates";
import { CHECKOUT_URL, FAQ_ITEMS } from "@/data/content";
import { SITE_URL } from "@/data/site";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Kit Emprende con Invitaciones Digitales",
    description:
      "Más de 1.000 plantillas editables en Canva + guía de precios, 3 scripts de WhatsApp, 10 ideas de Reels y licencia comercial para vender invitaciones digitales.",
    brand: {
      "@type": "Brand",
      name: "Nisqakuna",
    },
    offers: {
      "@type": "Offer",
      price: "14.90",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: CHECKOUT_URL,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Nisqakuna",
    url: SITE_URL.href,
    logo: new URL("/icon.svg", SITE_URL).href,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <a
        href="#contenido"
        className="fixed left-2.5 top-2.5 z-[200] -translate-y-[160%] rounded-[10px] bg-ink px-[18px] py-3 text-[0.9rem] font-semibold text-on-ink no-underline transition-transform duration-200 focus:translate-y-0 focus-visible:outline-on-ink"
      >
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido">
        <Hero />
        <Includes />
        <Templates />
        <SalesTools />
        <Offer />
        <Faq />
      </main>

      <Footer />
      <MobileCta />
    </>
  );
}
