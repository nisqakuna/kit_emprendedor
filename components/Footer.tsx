"use client";

import Link from "next/link";
import { TIKTOK_URL, WHATSAPP_LABEL, WHATSAPP_URL } from "@/data/content";
import { trackContact } from "@/lib/pixel";

export function Footer() {
  return (
    <footer
      id="contacto"
      className="border-t border-line bg-cream pb-[calc(28px_+_env(safe-area-inset-bottom))] pt-[42px] md:pb-7 md:pt-[clamp(42px,5vw,60px)]"
    >
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-[18px] border-b border-line pb-7 min-[601px]:flex-row min-[601px]:gap-7">
          <div>
            <p className="font-serif text-[clamp(1.4rem,2.1vw,1.7rem)] font-semibold leading-[1.2] tracking-[-0.01em] text-ink">
              Nisqakuna{" "}
              <span aria-hidden="true" className="mx-1 text-accent">
                ·
              </span>{" "}
              <em className="font-medium italic">Invita con estilo</em>
            </p>
            <p className="mt-1 text-[0.82rem] text-ink-faint">
              Kit Emprende con Invitaciones Digitales
            </p>
          </div>

          <div className="text-left min-[601px]:text-right">
            <p className="mb-0.5 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-ink-faint">
              Contacto por WhatsApp
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackContact}
              className="inline-flex min-h-11 items-center border-b border-transparent text-[0.94rem] font-semibold text-accent no-underline hover:border-current"
            >
              {WHATSAPP_LABEL}
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 pt-5 text-[0.8rem] text-ink-faint min-[601px]:flex-row min-[601px]:items-center">
          <p>© 2026 Nisqakuna</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link
              href="/privacidad"
              className="text-ink-faint no-underline underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              Aviso de privacidad
            </Link>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-faint no-underline underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              Ver más ejemplos en TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
