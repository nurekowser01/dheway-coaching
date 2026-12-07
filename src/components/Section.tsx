import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "paper" | "stone" | "ink";
};

const tones = {
  paper: "bg-paper text-charcoal",
  stone: "bg-stone text-charcoal",
  ink: "bg-ink text-white",
};

export function Section({
  children,
  className = "",
  id,
  tone = "paper",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`section-surface relative border-t border-ink/5 py-16 md:py-24 ${tones[tone]} ${className}`}
      data-tone={tone}
    >
      <div className="relative z-[1] mx-auto max-w-6xl px-5 md:px-8">
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-xs font-semibold tracking-[0.22em] text-sage uppercase ${className}`}
    >
      {children}
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <Section className="!pb-10 !pt-14 md:!pb-14 md:!pt-20">
      <div className="max-w-3xl">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
      </div>
    </Section>
  );
}
