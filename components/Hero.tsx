import { CTA_LABEL, HERO_MOCKUP_SRC, HERO_PHONES, HERO_STATS } from "@/data/content";
import { CtaLink } from "./ui";
import { Icon } from "./Icon";

const phoneClass =
  "absolute aspect-[9/18.4] rounded-[clamp(24px,5.6vw,40px)] bg-[#1C1516] p-[clamp(4px,0.85vw,7px)] font-sans leading-[1.2] shadow-[0_38px_60px_-32px_rgba(40,22,24,0.5),0_10px_22px_-12px_rgba(40,22,24,0.28)]";

const screenClass =
  "relative h-full w-full overflow-hidden rounded-[clamp(20px,4.8vw,34px)] bg-[#1C1516]";

const notchClass =
  "absolute left-1/2 top-[3.3%] z-[4] h-[2.4%] min-h-1 w-[30%] -translate-x-1/2 rounded-full bg-[#1C1516]";

const statItemClasses = [
  "border-l-0 pl-0 pr-[18px] min-[681px]:border-l-0 min-[681px]:pl-0 min-[681px]:pr-[26px]",
  "border-l border-line pl-[18px] pr-0 min-[681px]:pl-[26px] min-[681px]:pr-[26px]",
  "border-t border-t-line border-l-0 pl-0 pr-[18px] min-[681px]:border-t-0 min-[681px]:border-l min-[681px]:border-l-line min-[681px]:pl-[26px] min-[681px]:pr-[26px]",
  "border-t border-t-line border-l border-line pl-[18px] pr-0 min-[681px]:border-t-0 min-[681px]:pl-[26px] min-[681px]:pr-[26px]",
];

export function Hero() {
  return (
    <section
      id="inicio"
      aria-label="Presentación del kit"
      className="pt-[calc(var(--header-h)_+_clamp(40px,5.8vw,80px))] max-[639px]:pt-[calc(var(--header-h)_+_22px)] max-[480px]:pt-[calc(var(--header-h)_+_16px)]"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-9 max-[639px]:gap-6 max-[480px]:gap-5 min-[901px]:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] min-[901px]:gap-[clamp(32px,5vw,72px)]">
          <div className="max-w-[680px] min-[901px]:max-w-[600px]">
            <p className="mb-5 flex items-center gap-3 text-[0.74rem] font-bold uppercase tracking-[0.08em] text-accent min-[481px]:mb-6 min-[481px]:text-[0.78rem] max-[639px]:mb-3.5 max-[480px]:mb-3">
              <span aria-hidden="true" className="h-px w-[30px] bg-current opacity-75" />
              Kit Emprende con Invitaciones Digitales
            </p>

            <h1 className="text-balance font-serif text-[clamp(2.05rem,5.2vw,4.3rem)] font-semibold leading-[1.02] tracking-[-0.022em] text-ink">
              Empieza a vender invitaciones digitales{" "}
              <span className="font-medium italic">aunque nunca hayas diseñado</span>
            </h1>

            <p className="mt-5 max-w-[35em] text-[clamp(1rem,1.25vw,1.1rem)] leading-[1.7] text-ink-soft min-[481px]:mt-[26px] max-[639px]:mt-4 max-[480px]:mt-3.5 max-[480px]:leading-[1.6]">
              Más de 1.000 Plantillas Editables en Canva + Guía Práctica para
              Editar, Fijar Precios y Vender por WhatsApp.
            </p>

            <p className="mt-[18px] max-w-[36em] max-[480px]:mt-3 border-l-2 border-accent pl-4 text-[0.93rem] font-medium leading-[1.6] text-ink">
              Edita en minutos en Canva y entrégala lista para enviar por
              WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3.5 min-[481px]:mt-[34px] max-[639px]:mt-5 max-[480px]:mt-4 max-[480px]:gap-y-3">
              <CtaLink size="large">{CTA_LABEL}</CtaLink>
              <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-2xl border border-accent/25 bg-accent-soft px-3.5 py-2 text-[0.82rem] font-semibold leading-[1.4] text-ink">
                <s className="text-ink-faint decoration-1">
                  <span className="sr-only">Precio anterior: </span>
                  $29.80
                </s>
                <strong className="font-bold text-accent">
                  <span className="sr-only">Precio de lanzamiento: </span>
                  $14.90 USD
                </strong>
                <span className="whitespace-nowrap font-medium text-ink-soft">
                  · 50% dto. con cupón{" "}
                  <span className="font-bold tracking-[0.04em] text-accent">LANZAMIENTO</span>
                </span>
              </p>
              <a
                href="#incluye"
                className="group inline-flex min-h-11 items-center gap-2 border-b border-line-strong px-1 py-2 text-[0.93rem] font-semibold text-ink no-underline transition-colors hover:border-accent hover:text-accent"
              >
                Ver qué incluye
                <Icon
                  name="arrow-down"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>
            </div>

            <p className="mt-4 text-[0.8rem] font-semibold leading-[1.5] text-ink-soft">
              Pago único · Acceso a enlaces de Canva · Licencia comercial
            </p>
          </div>

          <div className="w-full max-w-[480px] justify-self-center px-0.5 pt-1.5 min-[481px]:px-0 min-[601px]:px-2.5 min-[901px]:max-w-[520px] min-[901px]:justify-self-end">
            {HERO_MOCKUP_SRC ? (
              <div className="relative w-full">
                <span
                  aria-hidden="true"
                  className="absolute inset-[5%_2%_7%_6%] z-0 bg-hero-blob [border-radius:48%_52%_46%_54%/42%_46%_54%_58%]"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={HERO_MOCKUP_SRC}
                  alt="Mockups de las plantillas de invitaciones digitales del kit"
                  className="relative z-10 mx-auto h-auto w-full max-w-[520px] object-contain"
                />
              </div>
            ) : (
            <div
              role="img"
              aria-label={`Mockup de tres invitaciones digitales en celular: ${HERO_PHONES.center.alt}, ${HERO_PHONES.left.alt} y ${HERO_PHONES.right.alt}`}
              className="relative aspect-[0.94] w-full"
            >
              <span
                aria-hidden="true"
                className="absolute inset-[5%_2%_7%_6%] z-0 bg-hero-blob [border-radius:48%_52%_46%_54%/42%_46%_54%_58%]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-[3%] -top-[3%] z-0 aspect-square w-[56%] rounded-full border border-line-strong opacity-70"
              />

              <div
                aria-hidden="true"
                className={`${phoneClass} left-0 top-[20%] z-20 w-[35.5%] origin-[80%_85%] rotate-[-7deg] max-[600px]:left-[4.5%] max-[600px]:w-[29%] max-[600px]:rotate-[-4.5deg]`}
              >
                <div className={screenClass}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={HERO_PHONES.left.src}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className={notchClass} />
                </div>
              </div>

              <div
                aria-hidden="true"
                className={`${phoneClass} right-0 top-[34%] z-10 w-[34.5%] origin-[20%_85%] rotate-[7deg] max-[600px]:right-[4.5%] max-[600px]:w-[29%] max-[600px]:rotate-[4.5deg]`}
              >
                <div className={screenClass}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={HERO_PHONES.right.src}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className={notchClass} />
                </div>
              </div>

              <div
                aria-hidden="true"
                className={`${phoneClass} left-[28.5%] top-[1.5%] z-30 w-[43%] max-[600px]:left-[30%] max-[600px]:w-[38%]`}
              >
                <div className={screenClass}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={HERO_PHONES.center.src}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className={notchClass} />
                </div>
              </div>
            </div>
            )}
          </div>
        </div>

        <ul
          aria-label="Cifras clave del kit"
          className="mt-[42px] grid list-none grid-cols-2 border-y border-line p-0 min-[481px]:mt-[48px] min-[681px]:mt-[clamp(48px,6.5vw,82px)] min-[681px]:grid-cols-4"
        >
          {HERO_STATS.map((stat, index) => (
            <li
              key={stat.label}
              className={`flex flex-col gap-1.5 py-5 min-[681px]:pb-[26px] min-[681px]:pt-6 ${statItemClasses[index]}`}
            >
              <strong className="font-serif text-[2.55rem] font-semibold leading-[0.95] tracking-[-0.02em] text-accent min-[481px]:text-[2.4rem] min-[681px]:text-[clamp(2.4rem,4vw,3.15rem)]">
                {stat.value}
              </strong>
              <span className="text-[0.84rem] font-medium leading-[1.45] text-ink-soft min-[481px]:text-[0.9rem]">
                {stat.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
