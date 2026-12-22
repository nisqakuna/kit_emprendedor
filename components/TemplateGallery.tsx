"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { TEMPLATE_CATEGORIES } from "@/data/content";
import { Icon } from "./Icon";
import { MockupCover } from "./MockupCover";

const TOTAL = TEMPLATE_CATEGORIES.length;

const roundButton =
  "inline-grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-full border border-line-strong bg-surface p-0 text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-default disabled:opacity-40";

const lightboxButton =
  "inline-grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-full border border-white/30 bg-white/10 p-0 text-white transition-colors hover:bg-white/20";

export function TemplateGallery() {
  const trackRef = useRef<HTMLUListElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<number | null>(null);

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [active, setActive] = useState<number | null>(null);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateArrows();
    track.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      track.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  const scrollByCards = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("li");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  const open = (index: number) => {
    lastTrigger.current = index;
    setActive(index);
  };

  const close = useCallback(() => setActive(null), []);

  const step = useCallback((direction: 1 | -1) => {
    setActive((current) =>
      current === null ? current : (current + direction + TOTAL) % TOTAL,
    );
  }, []);

  // Lock scroll, move focus into the dialog, restore it on close.
  useEffect(() => {
    if (active === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const cards = cardRefs.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      if (lastTrigger.current !== null) {
        cards[lastTrigger.current]?.focus({ preventScroll: true });
      }
    };
    // Only run when the dialog opens or closes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active === null]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active, close, step]);

  const trapFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !dialogRef.current) return;
    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])"),
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const current = active === null ? null : TEMPLATE_CATEGORIES[active];

  return (
    <div className="mt-12 min-[641px]:mt-[clamp(48px,6vw,72px)]">
      <div className="mb-5 flex items-end justify-between gap-4">
        <p className="text-[0.92rem] font-semibold text-ink-soft">
          Toca una categoría para verla en grande
        </p>
        <div className="hidden gap-2 min-[641px]:flex">
          <button
            type="button"
            aria-label="Ver categorías anteriores"
            aria-controls="plantillas-galeria"
            disabled={!canPrev}
            onClick={() => scrollByCards(-1)}
            className={roundButton}
          >
            <Icon name="arrow-right" className="h-[18px] w-[18px] rotate-180" />
          </button>
          <button
            type="button"
            aria-label="Ver más categorías"
            aria-controls="plantillas-galeria"
            disabled={!canNext}
            onClick={() => scrollByCards(1)}
            className={roundButton}
          >
            <Icon name="arrow-right" className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        id="plantillas-galeria"
        aria-label="Galería de mockups por categoría"
        className="-mx-[var(--gutter)] flex snap-x snap-mandatory list-none gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-4 pt-1 [scrollbar-width:thin] min-[641px]:mx-0 min-[641px]:gap-5 min-[641px]:scroll-px-0 min-[641px]:px-0"
      >
        {TEMPLATE_CATEGORIES.map((category, index) => (
          <li
            key={category.id}
            className="w-[62%] flex-none snap-start min-[481px]:w-[38%] min-[761px]:w-[27%] min-[1025px]:w-[calc((100%-4*1.25rem)/4.4)]"
          >
            <button
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              type="button"
              onClick={() => open(index)}
              aria-haspopup="dialog"
              aria-label={`Ver mockup de ${category.label}, ${category.count} plantillas`}
              className="group block w-full cursor-pointer rounded-lg border-0 bg-transparent p-0 text-left"
            >
              <MockupCover
                category={category}
                className="transition-transform duration-200 group-hover:-translate-y-1"
              />
              <span className="mt-3 flex items-baseline justify-between gap-2 px-0.5">
                <span className="text-[0.9rem] font-semibold leading-[1.35] text-ink">
                  {category.label}
                </span>
                <span
                  aria-hidden="true"
                  className="flex-none text-[0.8rem] font-bold text-accent"
                >
                  {category.count}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && active !== null && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-4 backdrop-blur-[3px]"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="plantillas-lightbox-title"
            onKeyDown={trapFocus}
            className="relative flex max-h-full w-full max-w-[560px] flex-col items-center gap-4"
          >
            <div className="flex w-full items-center justify-between gap-3 text-white">
              <div className="min-w-0">
                <h3
                  id="plantillas-lightbox-title"
                  className="truncate font-serif text-[clamp(1.35rem,3vw,1.9rem)] font-semibold leading-[1.15]"
                >
                  {current.label}
                </h3>
                <p className="text-[0.82rem] font-semibold text-white/75" aria-live="polite">
                  {current.count} plantillas · {active + 1} de {TOTAL}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Cerrar vista previa"
                className={lightboxButton}
              >
                <Icon name="x" className="h-5 w-5" />
              </button>
            </div>

            <div className="flex w-full items-center justify-center gap-3 min-[641px]:gap-6">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Categoría anterior"
                className={lightboxButton}
              >
                <Icon name="arrow-right" className="h-5 w-5 rotate-180" />
              </button>
              <div className="flex min-w-0 flex-1 items-center justify-center">
                <MockupCover key={current.id} category={current} size="large" variant="lightbox" />
              </div>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Categoría siguiente"
                className={lightboxButton}
              >
                <Icon name="arrow-right" className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
