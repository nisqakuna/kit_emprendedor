"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CTA_LABEL_COMPACT, NAV_LINKS } from "@/data/content";
import { ThemeToggle } from "./ThemeToggle";
import { CtaLink } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const changeMenu = useCallback((open: boolean) => {
    setMenuOpen(open);
    document.body.style.overflow = open ? "hidden" : "";
  }, []);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      setScrolled(scrollY > 8);

      const headerHeight = headerRef.current?.offsetHeight ?? 76;
      const probe = headerHeight + Math.min(window.innerHeight * 0.28, 220);
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main > section[id]"),
      );

      let currentSection: HTMLElement | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= probe) {
          currentSection = section;
        } else {
          break;
        }
      }

      const sectionId = currentSection?.id ?? null;
      const nextActive =
        sectionId && NAV_LINKS.some((link) => link.id === sectionId)
          ? sectionId
          : null;

      setActiveId((previous) => (previous === nextActive ? previous : nextActive));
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

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        changeMenu(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        changeMenu(false);
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 960px)");
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) changeMenu(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    desktopQuery.addEventListener("change", handleBreakpoint);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      desktopQuery.removeEventListener("change", handleBreakpoint);
    };
  }, [menuOpen, changeMenu]);

  return (
    <>
      {menuOpen && (
        <div
          aria-hidden="true"
          data-menu-backdrop
          onClick={() => changeMenu(false)}
          className="fixed inset-0 z-[90] bg-black/50 backdrop-blur-[2px] min-[960px]:hidden"
        />
      )}
    <header
      ref={headerRef}
      id="top"
      className={`fixed inset-x-0 top-0 z-[100] h-[var(--header-h)] border-b backdrop-blur-[14px] backdrop-saturate-[1.15] transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? "border-line bg-cream/95 shadow-[0_10px_30px_-26px_rgba(40,22,24,0.5)]"
          : "border-transparent bg-cream/90"
      }`}
    >
      <div className="container-page flex h-full items-center gap-3 min-[960px]:gap-7">
        <a
          href="#top"
          aria-label="Nisqakuna, inicio"
          className="inline-flex min-h-11 flex-none items-center font-serif text-[1.68rem] font-semibold leading-none tracking-[-0.01em] text-ink no-underline max-[380px]:text-[1.45rem]"
        >
          Nisqakuna<span className="text-accent">.</span>
        </a>

        <nav
          id="site-nav"
          aria-label="Navegación principal"
          className={`flex items-center gap-[clamp(18px,2.2vw,32px)] min-[960px]:ml-auto max-[960px]:absolute max-[960px]:inset-x-0 max-[960px]:top-full max-[960px]:ml-0 max-[960px]:max-h-[calc(100vh_-_var(--header-h))] max-[960px]:flex-col max-[960px]:items-stretch max-[960px]:gap-0 max-[960px]:overflow-y-auto max-[960px]:border-y max-[960px]:border-line max-[960px]:bg-cream max-[960px]:px-[var(--gutter)] max-[960px]:pb-4 max-[960px]:pt-1.5 max-[960px]:shadow-[0_24px_40px_-30px_rgba(36,20,22,0.35)] max-[960px]:transition-[opacity,transform,visibility] max-[960px]:duration-200 ${
            menuOpen
              ? "max-[960px]:visible max-[960px]:pointer-events-auto max-[960px]:translate-y-0 max-[960px]:opacity-100"
              : "max-[960px]:invisible max-[960px]:pointer-events-none max-[960px]:-translate-y-2 max-[960px]:opacity-0"
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                data-nav={link.id}
                aria-current={isActive ? "location" : undefined}
                onClick={() => changeMenu(false)}
                className={`relative inline-flex min-h-11 items-center justify-start py-2.5 text-[0.9rem] font-semibold no-underline transition-colors after:absolute after:inset-x-0 after:bottom-1.5 after:h-[1.5px] after:origin-left after:rounded-sm after:bg-accent after:transition-transform after:duration-200 after:content-[''] max-[960px]:min-h-[52px] max-[960px]:border-b max-[960px]:border-line/75 max-[960px]:px-1 max-[960px]:py-3.5 max-[960px]:text-[1.05rem] max-[960px]:last:border-b-0 max-[960px]:after:hidden ${
                  isActive
                    ? "text-accent after:scale-x-100"
                    : "text-ink-soft after:scale-x-0 hover:text-ink max-[960px]:text-ink"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex flex-none items-center gap-2.5 max-[960px]:ml-auto">
          <ThemeToggle />

          <CtaLink
            size="compact"
            withArrow={false}
            className="max-[639px]:hidden max-[380px]:px-3 max-[380px]:text-[0.8rem]"
          >
            {CTA_LABEL_COMPACT}
          </CtaLink>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => changeMenu(!menuOpen)}
            className="hidden h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-full border border-line-strong bg-transparent p-0 text-ink max-[960px]:inline-flex"
          >
            <span aria-hidden="true" className="relative block h-3 w-[18px]">
              <span
                className={`absolute left-0 h-[1.5px] w-[18px] rounded-sm bg-current transition-[top,transform] duration-200 ${
                  menuOpen ? "top-[5.5px] rotate-45" : "top-px"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-[18px] rounded-sm bg-current transition-[top,transform] duration-200 ${
                  menuOpen ? "top-[5.5px] -rotate-45" : "top-[10px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
    </>
  );
}
