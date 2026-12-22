"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { CTA_LABEL, FAQ_DEFAULT_OPEN_QUESTION, FAQ_ITEMS } from "@/data/content";
import {
  CtaLink,
  Kicker,
  sectionClass,
  sectionHeadClass,
  sectionTitleClass,
} from "./ui";
import { WhatsAppLink } from "./WhatsAppLink";

export function Faq() {
  const [openIndex, setOpenIndex] = useState(() =>
    Math.max(
      0,
      FAQ_ITEMS.findIndex((item) => item.question === FAQ_DEFAULT_OPEN_QUESTION),
    ),
  );
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % FAQ_ITEMS.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + FAQ_ITEMS.length) % FAQ_ITEMS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = FAQ_ITEMS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      buttonRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-title"
      className={sectionClass}
    >
      <div className="container-page max-w-[860px]">
        <div className={`${sectionHeadClass} mx-auto text-center`}>
          <Kicker centered className="mb-[18px]">
            Antes de comprar
          </Kicker>
          <h2 id="preguntas-title" className={sectionTitleClass}>
            Preguntas frecuentes
          </h2>
        </div>

        <div className="border-t border-line">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-btn-${index + 1}`;
            const panelId = `faq-panel-${index + 1}`;

            return (
              <div key={item.question} className="border-b border-line">
                <h3>
                  <button
                    ref={(node) => {
                      buttonRefs.current[index] = node;
                    }}
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className={`flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-0 py-[19px] text-left font-sans text-[clamp(0.98rem,1.2vw,1.06rem)] font-semibold leading-[1.45] transition-colors focus-visible:rounded-lg focus-visible:outline-offset-[-2px] min-[561px]:min-h-[68px] min-[561px]:gap-6 min-[561px]:px-0.5 min-[561px]:py-[22px] ${
                      isOpen
                        ? "text-accent-deep hover:text-accent-deep"
                        : "text-ink hover:text-accent"
                    }`}
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="relative h-5 w-5 flex-none text-current"
                    >
                      <span className="absolute left-0 top-[9.25px] h-[1.5px] w-5 rounded-sm bg-current" />
                      <span
                        className={`absolute left-[9.25px] top-0 h-5 w-[1.5px] rounded-sm bg-current transition-[transform,opacity] duration-200 ${
                          isOpen ? "rotate-90 opacity-0" : ""
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <section
                  id={panelId}
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="animate-faq-in pb-[22px] pr-3 min-[561px]:pb-6 min-[561px]:pr-11"
                >
                  <p className="max-w-[66ch] text-[0.96rem] leading-[1.72] text-ink-soft">
                    {item.answer}
                  </p>
                </section>
              </div>
            );
          })}
        </div>

        <div className="mt-9 flex flex-col items-center gap-4 min-[761px]:mt-[clamp(36px,4.5vw,52px)]">
          <CtaLink size="large">{CTA_LABEL}</CtaLink>
          <WhatsAppLink />
        </div>
      </div>
    </section>
  );
}
