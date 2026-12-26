import type { Metadata } from "next";
import Link from "next/link";
import { CTA_LABEL, WHATSAPP_URL } from "@/data/content";
import { CtaLink, Kicker, sectionClass } from "@/components/ui";

export const metadata: Metadata = {
  title: "Aviso de privacidad y cookies | Nisqakuna",
  description:
    "Cómo Nisqakuna usa cookies y el píxel de Meta en kitemprendedor.nisqakuna.com, para qué se usan tus datos y cómo ejercer tus derechos.",
};

export default function PrivacidadPage() {
  return (
    <main id="contenido" className={sectionClass}>
      <div className="container-page max-w-[760px]">
        <Kicker className="mb-[18px]">Legal</Kicker>
        <h1 className="text-balance font-serif text-[clamp(2.1rem,4.4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.018em] text-ink">
          Aviso de privacidad y cookies
        </h1>
        <p className="mt-4 text-[0.85rem] text-ink-faint">
          Última actualización: diciembre de 2026 · Nisqakuna
        </p>

        <div className="mt-9 space-y-7 text-[1rem] leading-[1.75] text-ink-soft">
          <section>
            <h2 className="mb-2 font-serif text-[1.45rem] font-semibold leading-[1.2] text-ink">
              Qué datos recogemos
            </h2>
            <p>
              Al navegar por este sitio usamos el píxel de Meta (Facebook) y
              cookies técnicas para registrar visitas, páginas vistas y clics en
              nuestros botones. También conservamos parámetros de origen como
              <code className="mx-1 rounded bg-surface-muted px-1.5 py-0.5 text-[0.9em]">
                utm_source
              </code>{" "}
              o
              <code className="mx-1 rounded bg-surface-muted px-1.5 py-0.5 text-[0.9em]">
                fbclid
              </code>{" "}
              cuando los traes en el enlace. No pedimos datos personales para
              navegar por la web.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-serif text-[1.45rem] font-semibold leading-[1.2] text-ink">
              Para qué los usamos
            </h2>
            <p>
              Para medir el rendimiento de la página, entender qué contenido
              resulta más útil y mostrar anuncios relevantes en Facebook e
              Instagram. Puedes limitar o eliminar las cookies desde la
              configuración de tu navegador en cualquier momento.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-serif text-[1.45rem] font-semibold leading-[1.2] text-ink">
              Compra en Hotmart
            </h2>
            <p>
              El pago se realiza en Hotmart, una plataforma externa con su
              propia política de privacidad. Nisqakuna no almacena datos de
              tarjetas ni de pago.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-serif text-[1.45rem] font-semibold leading-[1.2] text-ink">
              Tus derechos
            </h2>
            <p>
              Puedes solicitar acceso, rectificación o supresión de tus datos
              conforme a la Ley N.° 29733 de Protección de Datos Personales de
              Perú y su reglamento. Escríbenos por WhatsApp y te atendemos.
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 border-t border-line pt-8 min-[641px]:flex-row min-[641px]:items-center min-[641px]:gap-6">
          <CtaLink size="large">{CTA_LABEL}</CtaLink>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-[0.92rem] font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            ¿Dudas? Escríbenos por WhatsApp
          </a>
        </div>

        <p className="mt-8">
          <Link
            href="/"
            className="text-[0.9rem] font-semibold text-ink underline underline-offset-4 hover:text-accent"
          >
            ← Volver al inicio
          </Link>
        </p>
      </div>
    </main>
  );
}
