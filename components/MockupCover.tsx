import type { TemplateCategory } from "@/data/content";

/**
 * Preview of one template category. Shows the real mockup image when
 * `imageSrc` is set in data/content.ts; otherwise a styled invitation cover.
 */
export function MockupCover({
  category,
  size = "card",
  className = "",
  variant = "default",
}: {
  category: TemplateCategory;
  size?: "card" | "large";
  className?: string;
  /** "lightbox" renders the real mockup uncropped in its native 9:16 proportion. */
  variant?: "default" | "lightbox";
}) {
  const large = size === "large";

  if (category.imageSrc && variant === "lightbox") {
    return (
      <div
        className={`relative mx-auto aspect-[9/16] h-auto w-[min(100%,calc(min(75vh,100dvh-200px)*9/16))] max-w-full overflow-hidden rounded-lg shadow-[0_30px_46px_-28px_rgba(0,0,0,0.6)] ring-1 ring-white/15 ${className}`}
        style={{ backgroundColor: category.cover.bg }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={category.imageSrc}
          alt={`Ejemplo de invitación de ${category.label} editable en Canva`}
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    );
  }

  if (category.imageSrc) {
    return (
      <div
        className={`relative aspect-[3/4.15] w-full overflow-hidden rounded-lg shadow-[0_30px_46px_-28px_rgba(40,24,24,0.5)] ring-1 ring-black/10 ${className}`}
        style={{ backgroundColor: category.cover.bg }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={category.imageSrc}
          alt={`Ejemplo de invitación de ${category.label} editable en Canva`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative flex aspect-[3/4.15] w-full flex-col items-center justify-center overflow-hidden rounded-lg text-center shadow-[0_30px_46px_-28px_rgba(40,24,24,0.5)] ring-1 ring-black/10 ${
        large ? "px-6 pb-8 pt-10" : "px-3 pb-5 pt-6"
      } ${className}`}
      style={{ backgroundColor: category.cover.bg, color: category.cover.ink }}
    >
      <span
        className={`pointer-events-none absolute border opacity-[0.55] ${
          large
            ? "inset-[12px] rounded-b-[4px] rounded-t-[140px]"
            : "inset-[8px] rounded-b-[3px] rounded-t-[72px]"
        }`}
        style={{ borderColor: category.cover.accent }}
      />
      <span
        className={`relative font-serif font-semibold leading-[1.1] ${
          large ? "mb-4 text-[1.15rem]" : "mb-2 text-[0.72rem] min-[481px]:text-[0.85rem]"
        }`}
        style={{ color: category.cover.accent }}
      >
        Nisqakuna
      </span>
      <span
        className={`relative max-w-[7.5em] text-balance font-serif font-semibold leading-none tracking-[-0.01em] ${
          large ? "text-[clamp(2rem,6vw,2.8rem)]" : "text-[clamp(1.15rem,2.2vw,1.6rem)]"
        }`}
      >
        {category.coverTitle}
        {category.coverEmphasis && (
          <em className="block font-medium italic">{category.coverEmphasis}</em>
        )}
      </span>
      <span
        className={`relative ${large ? "my-4 w-9" : "my-2 w-5"} h-px`}
        style={{ backgroundColor: category.cover.accent }}
      />
      <span
        className={`relative font-bold uppercase tracking-[0.08em] opacity-80 ${
          large ? "text-[0.8rem]" : "text-[0.58rem] min-[481px]:text-[0.64rem]"
        }`}
      >
        {category.count} {category.count === 1 ? "plantilla" : "plantillas"}
      </span>
    </div>
  );
}
