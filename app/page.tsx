import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Includes } from "@/components/Includes";
import { MobileCta } from "@/components/MobileCta";
import { Offer } from "@/components/Offer";
import { SalesTools } from "@/components/SalesTools";
import { Templates } from "@/components/Templates";

export default function HomePage() {
  return (
    <>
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
