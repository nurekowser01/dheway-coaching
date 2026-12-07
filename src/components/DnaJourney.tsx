"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { Reveal } from "./Reveal";

export type DnaItem = {
  title: string;
  detail: string;
};

type DnaJourneyProps = {
  items: readonly DnaItem[];
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function DnaJourney({ items }: DnaJourneyProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const labelId = useId();
  const active = items[activeIndex] ?? items[0];

  const select = useCallback(
    (index: number) => {
      setActiveIndex(((index % items.length) + items.length) % items.length);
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
              <li key={item.title} className="relative pb-8 last:pb-0">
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
                    <p className="font-display text-xl text-ink">{item.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </button>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Desktop circular journey */}
      <div className="hidden lg:block">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-[640px]">
            {/* Outer soft ring */}
            <div
              className="pointer-events-none absolute inset-[8%] rounded-full border border-sage/25"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-[8%] rounded-full border border-dashed border-sage/15"
              style={{ transform: "scale(1.04)" }}
              aria-hidden
            />

            {/* Connector dots along the ring */}
            <svg
              className="pointer-events-none absolute inset-[8%] h-[84%] w-[84%] text-sage/35"
              viewBox="0 0 100 100"
              aria-hidden
            >
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.35"
                strokeDasharray="1.2 2.4"
              />
            </svg>

            {/* Center hub + active detail */}
            <div className="absolute inset-[28%] z-10 flex flex-col items-center justify-center rounded-full border border-ink/10 bg-paper/95 px-8 text-center shadow-[0_30px_60px_-40px_rgba(15,28,46,0.55)] backdrop-blur-sm">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-sage uppercase">
                Dhe Way® DNA
              </p>
              <p className="mt-1 text-[11px] tracking-wide text-muted">
                10 elements · one system
              </p>
              <div
                id={labelId}
                className="mt-4 max-w-[220px]"
                aria-live="polite"
              >
                <p className="text-xs tracking-[0.18em] text-sage uppercase">
                  {pad(activeIndex + 1)}
                </p>
                <p className="mt-1 font-display text-2xl leading-tight text-ink">
                  {active.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {active.detail}
                </p>
              </div>
            </div>

            {/* Numbered nodes */}
            {items.map((item, index) => {
              const angle = (360 / items.length) * index - 90;
              const rad = (angle * Math.PI) / 180;
              const radius = 42; // % from center
              const x = 50 + radius * Math.cos(rad);
              const y = 50 + radius * Math.sin(rad);
              const isActive = index === activeIndex;

              return (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Step ${pad(index + 1)}: ${item.title}`}
                  aria-describedby={labelId}
                  aria-current={isActive ? "step" : undefined}
                  onMouseEnter={() => select(index)}
                  onFocus={() => select(index)}
                  onClick={() => select(index)}
                  className={`absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 outline-none transition-transform duration-300 ${
                    isActive ? "scale-110" : "hover:scale-105"
                  }`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full border text-sm font-semibold tracking-wide transition-all duration-300 ${
                      isActive
                        ? "border-sage bg-sage text-white shadow-[0_14px_30px_-12px_rgba(95,122,106,0.95)]"
                        : "border-ink/15 bg-white text-ink hover:border-sage/50"
                    }`}
                  >
                    {pad(index + 1)}
                  </span>
                  <span
                    className={`max-w-[88px] text-center text-[11px] leading-tight transition-colors duration-300 ${
                      isActive ? "font-medium text-ink" : "text-muted"
                    }`}
                  >
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <p className="mt-6 text-center text-xs tracking-wide text-muted">
          Hover or use arrow keys to move through the journey
        </p>
      </div>
    </div>
  );
}
