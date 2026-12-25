import { CTA_LABEL, TEMPLATE_CATEGORIES } from "@/data/content";
import { TemplateGallery } from "./TemplateGallery";
import {
  CtaLink,
  Kicker,
  sectionHeadClass,
  sectionLeadClass,
  sectionTitleClass,
} from "./ui";

export function Templates() {
  return (
    <section
      id="plantillas"
      aria-labelledby="plantillas-title"
      className="bg-cream-alt py-[clamp(76px,9.5vw,128px)] max-[480px]:py-[72px]"
    >
      <div className="container-page">
        <div className={sectionHeadClass}>
          <Kicker className="mb-[18px]">Las plantillas</Kicker>
          <h2 id="plantillas-title" className={sectionTitleClass}>
            Más de 1.000 plantillas para 7 tipos de evento
          </h2>
          <p className={sectionLeadClass}>
            Diseños listos para personalizar en los eventos con más demanda.
          </p>
        </div>

        <ul
          aria-label="Categorías de plantillas"
          className="grid list-none grid-cols-1 border-t border-line-strong/80 p-0 min-[561px]:grid-cols-2 min-[561px]:gap-x-10 min-[1025px]:grid-cols-3 min-[1025px]:gap-x-12"
        >
          {TEMPLATE_CATEGORIES.map((category) => (
            <li
              key={category.id}
              className="flex items-center justify-between gap-4 border-b border-line-strong/80 py-[15px]"
            >
              <span className="text-[0.98rem] font-semibold leading-[1.4] text-ink">
                {category.label}
              </span>
              <span className="sr-only">, {category.count} plantillas</span>
              <span
                aria-hidden="true"
                className="inline-grid h-8 min-w-8 flex-none place-items-center rounded-full bg-accent-soft px-2 font-serif text-[1.05rem] font-semibold leading-none text-accent"
              >
                {category.count}
              </span>
            </li>
          ))}
        </ul>

        <TemplateGallery />

        <div className="mt-10 flex flex-col items-center gap-3 text-center min-[641px]:mt-[clamp(40px,5vw,56px)]">
          <CtaLink size="large">{CTA_LABEL}</CtaLink>
        </div>
      </div>
    </section>
  );
}
