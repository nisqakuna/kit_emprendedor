"use client";

import { useEffect, useState } from "react";
import { CTA_LABEL_COMPACT, PRICE_BASE, PRICE_LAUNCH } from "@/data/content";
import { CtaLink } from "./ui";

export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const hero = document.getElementById("inicio");
      const shouldShow = Boolean(hero && hero.getBoundingClientRect().bottom <= 0);
      setVisible((previous) => (previous === shouldShow ? previous : shouldShow));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pageshow", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pageshow", onScroll);
    };
  }, []);

  return (
    <div
      id="mobile-cta"
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-[80] hidden items-center justify-between gap-2 border-t border-line bg-cream/95 px-3 pb-[calc(10px_+_env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-16px_34px_-26px_rgba(40,22,24,0.45)] backdrop-blur-[14px] transition-[transform,visibility] duration-300 max-md:flex min-[381px]:gap-3 min-[381px]:px-4 ${
        visible ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <div className="flex min-w-0 flex-col leading-[1.3]">
        <strong className="whitespace-nowrap text-[0.78rem] font-bold text-ink min-[381px]:text-[0.82rem]">
          Kit Emprende
        </strong>
        <span className="flex items-baseline gap-1.5 whitespace-nowrap text-[0.7rem] leading-[1.3] min-[381px]:text-[0.74rem]">
          <s className="text-ink-faint decoration-1">
            <span className="sr-only">Precio anterior: </span>
            {PRICE_BASE}
          </s>
          <strong className="font-bold text-accent">
            <span className="sr-only">Precio de lanzamiento: </span>
            {PRICE_LAUNCH}
          </strong>
        </span>
      </div>
      <CtaLink size="compact" withArrow={false} className="shrink-0">
        {CTA_LABEL_COMPACT}
      </CtaLink>
    </div>
  );
}
