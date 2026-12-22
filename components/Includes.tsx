import {
  ACCESS_LABEL,
  CTA_LABEL,
  EDITION_LABEL,
  INCLUDES,
  STEPS,
} from "@/data/content";
import {
  CtaLink,
  IconBox,
  Kicker,
  sectionClass,
  sectionLeadClass,
  sectionTitleClass,
  subtitleClass,
} from "./ui";

export function Includes() {
  return (
    <section id="incluye" aria-labelledby="incluye-title" className={sectionClass}>
      <div className="container-page">
        <div className="grid grid-cols-1 items-start gap-9 min-[901px]:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] min-[901px]:gap-[clamp(40px,7.5vw,104px)]">
          <div>
            <Kicker className="mb-[18px]">El kit</Kicker>
            <h2 id="incluye-title" className={sectionTitleClass}>
              Todo lo que necesitas para empezar a vender
            </h2>
            <p className={`${sectionLeadClass} max-w-[56ch] min-[901px]:max-w-[34ch]`}>
              No necesitas ser diseñadora ni empezar desde cero: cada plantilla ya
              está lista para cambiar nombres, fechas y detalles en minutos y
              entregarla al cliente como invitación terminada.
            </p>
            <p className="mt-[22px] max-w-[300px] border-t border-line pt-[18px] text-[0.8rem] font-semibold tracking-[0.01em] text-ink-soft min-[901px]:mt-8">
              {EDITION_LABEL}
            </p>
          </div>

          <div className="min-w-0">
            <ul className="list-none border-t border-line p-0">
              {INCLUDES.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[46px_minmax(0,1fr)] items-start gap-[18px] border-b border-line py-5"
                >
                  <IconBox name={item.icon} />
                  <div>
                    <h3 className="mb-0.5 mt-2.5 text-base font-bold leading-[1.45] text-ink">
                      {item.title}
                    </h3>
                    <p className="text-[0.94rem] leading-[1.6] text-ink-soft">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-[18px] flex items-start gap-2.5 text-[0.8rem] font-semibold text-ink-soft">
              <span
                aria-hidden="true"
                className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-accent"
              />
              {ACCESS_LABEL}
            </p>
          </div>
        </div>

        <div
          id="como-funciona"
          className="mt-14 border-t border-line pt-10 min-[821px]:mt-[clamp(56px,7.5vw,92px)] min-[821px]:pt-[clamp(40px,5vw,60px)]"
        >
          <div className="mb-[26px] min-[821px]:mb-[clamp(26px,3.5vw,36px)]">
            <Kicker className="mb-[18px]">Cómo funciona</Kicker>
            <h3 className={subtitleClass}>Tu primera invitación en 3 pasos</h3>
          </div>

          <ol className="grid list-none grid-cols-1 gap-0 p-0 min-[821px]:grid-cols-3 min-[821px]:gap-[clamp(24px,3.5vw,44px)]">
            {STEPS.map((step) => (
              <li
                key={step.number}
                className="grid grid-cols-[54px_minmax(0,1fr)] gap-x-3.5 border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0 min-[821px]:block min-[821px]:border-t-0 min-[821px]:p-0"
              >
                <span
                  aria-hidden="true"
                  className="row-span-2 font-serif text-[2.4rem] font-medium italic leading-[0.9] text-accent min-[821px]:mb-3.5 min-[821px]:text-[clamp(2.2rem,3.4vw,2.8rem)] min-[821px]:leading-none"
                >
                  {step.number}
                </span>
                <h4 className="mb-1.5 mt-0.5 text-[1.02rem] font-bold leading-[1.4] text-ink min-[821px]:mt-0">
                  {step.title}
                </h4>
                {step.code ? (
                  <p className="text-[0.94rem] leading-[1.6] text-ink-soft">
                    <span className="inline-block whitespace-nowrap rounded-[7px] border border-line-strong bg-surface-muted px-2.5 py-[3px] text-[0.85em] font-semibold text-ink">
                      {step.code}
                    </span>
                  </p>
                ) : (
                  <p className="text-[0.94rem] leading-[1.6] text-ink-soft">
                    {step.text}
                  </p>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-9 flex justify-center min-[821px]:mt-[clamp(36px,4.5vw,52px)] min-[821px]:justify-start">
            <CtaLink size="large" className="max-[480px]:w-full">
              {CTA_LABEL}
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
