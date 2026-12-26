"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "nisqakuna-cookie-notice";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
      } catch {
        setVisible(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage unavailable (private mode): just hide the banner.
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de cookies y privacidad"
      className="fixed inset-x-0 bottom-0 z-[90] border-t border-line-strong bg-cream/95 px-[var(--gutter)] py-3.5 shadow-[0_-16px_34px_-26px_rgba(40,22,24,0.45)] backdrop-blur-[14px] max-md:bottom-[calc(72px_+_env(safe-area-inset-bottom))]"
    >
      <div className="container-page flex flex-col items-start gap-3 min-[641px]:flex-row min-[641px]:items-center min-[641px]:justify-between min-[641px]:gap-6">
        <p className="max-w-[62ch] text-[0.82rem] leading-[1.55] text-ink-soft">
          Usamos cookies y el píxel de Meta para medir visitas y mejorar este
          sitio. Al continuar aceptas su uso.{" "}
          <Link
            href="/privacidad"
            className="font-semibold text-accent underline underline-offset-2"
          >
            Aviso de privacidad
          </Link>
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="inline-flex min-h-10 flex-none items-center justify-center rounded-full border border-accent bg-accent px-6 text-[0.85rem] font-bold text-on-cta transition-colors hover:bg-accent-hover hover:border-accent-hover"
        >
          Entendido
        </button>
      </div>
    </div>
  );
}
