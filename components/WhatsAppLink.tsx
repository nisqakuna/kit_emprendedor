"use client";

import { WHATSAPP_URL } from "@/data/content";
import { trackContact } from "@/lib/pixel";
import { Icon } from "./Icon";

export function WhatsAppLink({
  tone = "default",
  className = "",
}: {
  /** "band" = light text for the burgundy offer band. */
  tone?: "default" | "band";
  className?: string;
}) {
  const toneClass =
    tone === "band"
      ? "text-[#FFF4EC] decoration-[#FFF4EC]/50 hover:decoration-[#FFF4EC]"
      : "text-accent decoration-accent/40 hover:decoration-accent";

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackContact}
      className={`inline-flex min-h-11 items-center gap-2 text-[0.92rem] font-semibold underline underline-offset-4 transition-colors ${toneClass} ${className}`}
    >
      <Icon name="chat" className="h-[18px] w-[18px]" />
      ¿Tienes dudas? Escríbenos por WhatsApp
    </a>
  );
}
