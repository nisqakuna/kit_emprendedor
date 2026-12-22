import { CTA_LABEL, SALES_TOOLS } from "@/data/content";
import {
  CtaLink,
  IconBox,
  Kicker,
  sectionClass,
  sectionHeadClass,
  sectionLeadClass,
  sectionTitleClass,
} from "./ui";

export function SalesTools() {
  return (
    <section id="vender" aria-labelledby="vender-title" className={sectionClass}>
      <div className="container-page">
        <div className={sectionHeadClass}>
          <Kicker className="mb-[18px]">Además recibes...</Kicker>
          <h2 id="vender-title" className={sectionTitleClass}>
            Herramientas para vender desde el día 1
          </h2>
          <p className={sectionLeadClass}>
            Además de las plantillas, el kit incluye lo que necesitas para fijar
            tus precios, atender a tus clientes y conseguir ventas.
          </p>
        </div>

        <ul className="grid list-none grid-cols-1 gap-[18px] p-0 min-[821px]:grid-cols-3">
          {SALES_TOOLS.map((tool) => (
            <li
              key={tool.title}
              className="rounded-[20px] border border-line bg-surface p-[22px_18px] shadow-[0_24px_50px_-46px_rgba(40,24,24,0.3)] min-[561px]:rounded-[22px] min-[561px]:p-[clamp(24px,3vw,32px)]"
            >
              <IconBox name={tool.icon} size="sm" className="mb-5" />
              <h3 className="mb-2 font-serif text-[clamp(1.5rem,2.2vw,1.8rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-ink">
                {tool.title}
              </h3>
              <p className="text-[0.95rem] leading-[1.65] text-ink-soft">
                {tool.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-3 text-center min-[641px]:mt-[clamp(48px,6vw,64px)]">
          <CtaLink size="large">{CTA_LABEL}</CtaLink>
        </div>
      </div>
    </section>
  );
}
