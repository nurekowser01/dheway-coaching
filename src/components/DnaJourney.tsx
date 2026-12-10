"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useState } from "react";
import { Reveal } from "./Reveal";

export type DnaItem = {
  title: string;
  detail: string;
  image: string;
};

type DnaJourneyProps = {
  items: readonly DnaItem[];
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function DnaStepMedia({
  item,
  sizeClass,
}: {
  item: DnaItem;
  sizeClass: string;
}) {
  return (
    <Image
      src={item.image}
      alt=""
      width={160}
      height={160}
      className={`float-left mr-5 mb-3 rounded-full object-cover [shape-outside:circle()] ${sizeClass}`}
    />
  );
}

export function DnaJourney({ items }: DnaJourneyProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fadeKey, setFadeKey] = useState(0);
  const labelId = useId();
  const active = items[activeIndex] ?? items[0];

  const select = useCallback(
    (index: number) => {
      const next = ((index % items.length) + items.length) % items.length;
      setActiveIndex(next);
      setFadeKey((k) => k + 1);
    },
    [items.length],
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (!target?.closest("[data-dna-journey]")) return;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        select(activeIndex + 1);
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        select(activeIndex - 1);
      }
      if (event.key === "Home") {
        event.preventDefault();
        select(0);
      }
      if (event.key === "End") {
        event.preventDefault();
        select(items.length - 1);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, items.length, select]);

  return (
    <div data-dna-journey className="mt-12">
      {/* Mobile / tablet timeline */}
      <div className="lg:hidden">
        <Reveal>
          <p className="mb-8 text-xs font-semibold tracking-[0.2em] text-sage uppercase">
            Journey · 10 elements · one system
          </p>
        </Reveal>
        <ol className="relative ms-3 space-y-0 border-l border-sage/40 pl-8">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={`${item.title}-${index}`} className="relative pb-8 last:pb-0">
                <button
                  type="button"
                  onClick={() => select(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={`absolute -left-[2.55rem] top-0 flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold tracking-wide transition-all duration-300 ${
                    isActive
                      ? "border-sage bg-sage text-white shadow-[0_10px_24px_-12px_rgba(95,122,106,0.9)] scale-105"
                      : "border-sage/40 bg-paper text-ink hover:border-sage hover:bg-stone"
                  }`}
                >
                  {pad(index + 1)}
                </button>
                <Reveal delayMs={index * 40}>
                  <button
                    type="button"
                    onClick={() => select(index)}
                    className={`w-full rounded-lg border px-4 py-4 text-left transition-colors duration-300 ${
                      isActive
                        ? "border-sage/40 bg-white shadow-[0_18px_40px_-30px_rgba(15,28,46,0.45)]"
                        : "border-transparent bg-transparent hover:border-ink/10 hover:bg-white/70"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <DnaStepMedia item={item} sizeClass="h-24 w-24" />
                      <p className="font-display text-xl text-ink">{item.title}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Desktop horizontal stepper + detail stage */}
      <div className="hidden lg:block">
        <Reveal>
          <p className="mb-8 text-center text-xs font-semibold tracking-[0.22em] text-sage uppercase">
            Dhe Way® DNA · 10 elements · one system
          </p>

          {/* Stepper rail */}
          <ol className="relative mx-auto flex max-w-4xl items-start justify-between">
            <span
              className="pointer-events-none absolute top-5 right-[5%] left-[5%] h-px bg-sage/30"
              aria-hidden
            />

            {items.map((item, index) => {
              const isActive = index === activeIndex;
              const isPast = index < activeIndex;
              return (
                <li
                  key={`${item.title}-${index}`}
                  className="relative z-10 flex flex-1 flex-col items-center"
                >
                  <button
                    type="button"
                    aria-label={`Step ${pad(index + 1)}: ${item.title}`}
                    aria-describedby={labelId}
                    aria-current={isActive ? "step" : undefined}
                    onMouseEnter={() => select(index)}
                    onFocus={() => select(index)}
                    onClick={() => select(index)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold tracking-wide transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-sage/40 ${
                      isActive
                        ? "border-sage bg-sage text-white shadow-[0_12px_28px_-12px_rgba(95,122,106,0.95)] scale-110"
                        : isPast
                          ? "border-sage/60 bg-stone text-ink"
                          : "border-ink/15 bg-white text-ink hover:border-sage/50"
                    }`}
                  >
                    {pad(index + 1)}
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Detail stage */}
          <div className="relative mx-auto mt-10 max-w-3xl">
            <button
              type="button"
              aria-label="Previous step"
              onClick={() => select(activeIndex - 1)}
              className="absolute top-1/2 left-0 z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-white/40 text-ink/55 backdrop-blur-sm transition-all duration-300 hover:border-sage/40 hover:bg-white/70 hover:text-ink hover:shadow-[0_12px_28px_-16px_rgba(15,28,46,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className="translate-x-[-1px]"
              >
                <path
                  d="M15 6L9 12L15 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Next step"
              onClick={() => select(activeIndex + 1)}
              className="absolute top-1/2 right-0 z-20 flex h-12 w-12 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-white/40 text-ink/55 backdrop-blur-sm transition-all duration-300 hover:border-sage/40 hover:bg-white/70 hover:text-ink hover:shadow-[0_12px_28px_-16px_rgba(15,28,46,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className="translate-x-[1px]"
              >
                <path
                  d="M9 6L15 12L9 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="rounded-xl border border-ink/10 bg-white px-12 py-10 text-left shadow-[0_28px_60px_-42px_rgba(15,28,46,0.4)] md:px-14 md:py-12">
              <div
                key={fadeKey}
                id={labelId}
                className="animate-fade-rise overflow-hidden motion-reduce:animate-none"
                aria-live="polite"
              >
                {active ? (
                  <>
                    <DnaStepMedia
                      item={active}
                      sizeClass="h-36 w-36 md:h-40 md:w-40"
                    />
                    <p className="text-xs tracking-[0.2em] text-sage uppercase">
                      Step {pad(activeIndex + 1)} of {pad(items.length)}
                    </p>
                    <h3 className="mt-3 font-display text-3xl text-ink md:text-4xl">
                      {active.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
                      {active.detail}
                    </p>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
