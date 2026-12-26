"use client";

import type { ReactNode } from "react";
import { CHECKOUT_URL } from "@/data/content";
import { buildCheckoutUrl, trackCheckout } from "@/lib/pixel";
import { Icon, type IconName } from "./Icon";

export const sectionClass =
  "py-[clamp(76px,9.5vw,128px)] max-[480px]:py-[72px]";
export const sectionHeadClass =
  "mb-[34px] max-w-[760px] min-[761px]:mb-[clamp(36px,5vw,56px)]";
export const sectionTitleClass =
  "text-balance font-serif text-[clamp(2.25rem,4.4vw,3.45rem)] font-semibold leading-[1.03] tracking-[-0.018em] text-ink";
export const sectionLeadClass =
  "mt-5 max-w-[60ch] text-[1.04rem] leading-[1.75] text-ink-soft max-md:text-base";
export const subtitleClass =
  "text-balance font-serif text-[clamp(1.7rem,2.7vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.012em] text-ink";

export function Kicker({
  children,
  centered = false,
  className = "",
}: {
  children: ReactNode;
  centered?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[0.75rem] font-bold uppercase tracking-[0.09em] text-accent ${
        centered ? "justify-center" : ""
      } ${className}`}
    >
      {!centered && (
        <span aria-hidden="true" className="h-px w-[26px] bg-current opacity-75" />
      )}
      {children}
    </p>
  );
}

const ICON_BOX_SIZES = {
  md: "h-[46px] w-[46px] basis-[46px]",
  sm: "h-11 w-11 basis-11",
  xs: "h-[42px] w-[42px] basis-[42px]",
} as const;

const ICON_BOX_TONES = {
  default: "border-line-strong bg-surface-soft text-accent",
  accent: "border-accent/25 bg-accent-soft text-accent",
  muted: "border-line-strong bg-surface-muted text-ink-faint",
} as const;

export function IconBox({
  name,
  size = "md",
  tone = "default",
  className = "",
}: {
  name: IconName;
  size?: keyof typeof ICON_BOX_SIZES;
  tone?: keyof typeof ICON_BOX_TONES;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid flex-none place-items-center rounded-full border ${ICON_BOX_TONES[tone]} ${ICON_BOX_SIZES[size]} ${className}`}
    >
      <Icon name={name} className="h-[21px] w-[21px]" />
    </span>
  );
}

const CTA_SIZES = {
  compact: "min-h-11 px-5 text-[0.85rem] shadow-none",
  normal:
    "min-h-[52px] px-7 text-[0.95rem] shadow-[0_14px_28px_-18px_rgba(122,31,43,0.65)]",
  large:
    "min-h-[58px] px-[34px] text-base shadow-[0_14px_28px_-18px_rgba(122,31,43,0.65)] max-[480px]:px-[26px]",
} as const;

const isExternalCheckout = /^https?:\/\//.test(CHECKOUT_URL);

export function CtaLink({
  children,
  size = "normal",
  withArrow = true,
  block = false,
  className = "",
}: {
  children: ReactNode;
  size?: keyof typeof CTA_SIZES;
  withArrow?: boolean;
  block?: boolean;
  className?: string;
}) {
  const hoverMotion =
    size === "compact"
      ? ""
      : "hover:-translate-y-px hover:shadow-[0_18px_32px_-18px_rgba(122,31,43,0.7)] active:translate-y-0";

  return (
    <a
      href={CHECKOUT_URL}
      target={isExternalCheckout ? "_blank" : undefined}
      rel={isExternalCheckout ? "noopener noreferrer" : undefined}
      onClick={(event) => {
        event.currentTarget.href = buildCheckoutUrl();
        trackCheckout();
      }}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full border border-cta bg-cta font-sans font-bold leading-[1.2] tracking-[0.005em] text-on-cta no-underline transition-[background-color,border-color,transform,box-shadow] duration-200 hover:border-cta-hover hover:bg-cta-hover ${CTA_SIZES[size]} ${hoverMotion} ${
        block ? "mx-auto w-full max-w-[400px]" : ""
      } ${className}`}
    >
      {children}
      {withArrow && (
        <Icon
          name="arrow-right"
          className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-[3px]"
        />
      )}
    </a>
  );
}
