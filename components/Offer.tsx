import {
  COUPON_CODE,
  COUPON_DISCOUNT,
  CTA_LABEL,
  PRICE_BASE,
  PRICE_LAUNCH,
  EDITION_LABEL,
  OFFER_INCLUDES,
  OFFICIAL_DESCRIPTION,
} from "@/data/content";
import { Icon } from "./Icon";
import { CtaLink, sectionClass } from "./ui";
import { WhatsAppLink } from "./WhatsAppLink";

export function Offer() {
  return (
    <section
      id="precio"
      aria-labelledby="precio-title"
      className={`${sectionClass} relative overflow-hidden bg-[#7A1F2B] pb-[clamp(76px,9vw,120px)] text-[#FFF6EF] dark:bg-[#4A121C] max-[480px]:pb-[72px]`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[12%] -top-[30%] aspect-square w-[52%] rounded-full border border-white/10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[35%] -right-[10%] aspect-square w-[48%] rounded-full bg-white/[0.04]"
      />

      <div className="container-page relative">
        <div className="relative mx-auto max-w-[700px] overflow-hidden rounded-[22px] border border-white/15 bg-surface px-4 pb-7 pt-[34px] text-center shadow-[0_50px_90px_-40px_rgba(20,4,8,0.7),0_16px_36px_-24px_rgba(20,4,8,0.45)] min-[381px]:px-5 min-[641px]:rounded-[26px] min-[641px]:px-[clamp(22px,5.5vw,64px)] min-[641px]:pb-[clamp(28px,4.5vw,44px)] min-[641px]:pt-[clamp(34px,5.5vw,60px)]">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-[3px] w-[84px] -translate-x-1/2 rounded-b bg-accent"
          />

          <p className="mb-[18px] text-[0.7rem] font-bold uppercase tracking-[0.07em] text-accent min-[481px]:text-[0.75rem]">
            {EDITION_LABEL}
          </p>
          <h2
            id="precio-title"
            className="text-balance font-serif text-[clamp(2.1rem,4.2vw,3rem)] font-semibold leading-[1.04] tracking-[-0.018em] text-ink"
          >
            Kit Emprende con Invitaciones Digitales
          </h2>
          <p className="mx-auto mt-[18px] max-w-[520px] text-[0.98rem] leading-[1.7] text-ink-soft">
            {OFFICIAL_DESCRIPTION}
          </p>

          <ul className="mx-auto mb-0 mt-6 grid max-w-none list-none gap-2.5 border-t border-line p-0 pt-[22px] text-left min-[481px]:mt-7 min-[481px]:max-w-[430px] min-[641px]:mt-8 min-[641px]:pt-[clamp(22px,3vw,28px)]">
            {OFFER_INCLUDES.map((item) => (
              <li
                key={item}
                className="grid grid-cols-[18px_minmax(0,1fr)] items-start gap-[11px] text-[0.93rem] font-medium leading-[1.55] text-ink"
              >
                <Icon
                  name="check"
                  className="mt-[3px] h-[17px] w-[17px] stroke-2 text-accent"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mb-[22px] mt-[26px] min-[641px]:mb-[clamp(22px,3vw,28px)] min-[641px]:mt-[clamp(26px,3.6vw,36px)]">
            <p className="mb-2 flex flex-wrap items-center justify-center gap-2 text-[0.86rem] text-ink-faint">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.03em]">
                Precio regular
              </span>
              <s className="decoration-1">
                <span className="sr-only">Precio anterior: </span>
                {PRICE_BASE}
              </s>
            </p>
            <p className="flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1.5 font-serif leading-none text-accent">
              <span className="sr-only">Precio de lanzamiento: </span>
              <span className="text-[clamp(2.4rem,9vw,4.1rem)] font-semibold tracking-[-0.02em]">
                {PRICE_LAUNCH}
              </span>
            </p>
            <p className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-[0.82rem] leading-[1.5] text-ink-soft">
              <span>Precio de lanzamiento con el cupón</span>
              <span className="inline-flex items-center rounded-full border border-dashed border-accent/60 bg-accent-soft px-2.5 py-[3px] text-[0.78rem] font-bold tracking-[0.06em] text-accent">
                {COUPON_CODE}
              </span>
              <span className="font-semibold text-ink">· {COUPON_DISCOUNT}</span>
            </p>
          </div>

          <CtaLink size="large" block>
            {CTA_LABEL}
          </CtaLink>

          <p className="mt-[22px] border-t border-line pt-[18px] text-[0.78rem] font-semibold text-ink-soft">
            Pago único · Acceso a enlaces de Canva · Licencia comercial
          </p>
        </div>

        <div className="mt-7 flex justify-center text-center">
          <WhatsAppLink tone="band" />
        </div>
      </div>
    </section>
  );
}
