import { connection } from "next/server";
import { AnimatedImage } from "@/components/AnimatedImage";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { CredentialsStrip } from "@/components/CredentialsStrip";
import { DnaJourney } from "@/components/DnaJourney";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, Section } from "@/components/Section";
import { getSiteContent } from "@/lib/db";

// CMS content is request-time (Neon/Blob); allow blocking render.
export const instant = false;

export default async function HomePage() {
  await connection();
  const content = await getSiteContent();
  const {
    about,
    book,
    coaching,
    contact,
    hero,
    method,
    packages,
    site,
    images,
    credentials,
  } = content;

  return (
    <>
      <section id="top" className="relative min-h-[88vh] overflow-hidden bg-ink text-white">
        <AnimatedImage
          src={images.hero}
          alt="Silhouette of one person helping another climb a rocky peak at golden hour"
          fill
          priority
          zoomFrom={1.08}
          className="object-cover object-[center_30%] opacity-55"
          wrapperClassName="absolute inset-0"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />

        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-24 md:pt-20">
          <p className="animate-fade-rise font-script text-3xl text-stone/90 md:text-4xl">
            {hero.eyebrow.toLowerCase()}
          </p>
          <h1 className="animate-fade-rise animate-delay-1 mt-3 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            {hero.brand}
          </h1>
          <p className="animate-fade-rise animate-delay-2 mt-5 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
            {hero.support}
          </p>
          <div className="animate-fade-rise animate-delay-3 mt-9 flex flex-wrap gap-3">
            <Button href="#contact" variant="light">
              Schedule a discovery
            </Button>
            <Button
              href="#method"
              variant="ghost"
              className="border-white/30 text-white hover:border-white/50 hover:bg-white/10"
            >
              Explore the method
            </Button>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" className="scroll-mt-header">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <Reveal>
            <AnimatedImage
              src={images.headshot}
              alt="Edge Walker, coach for Dhe Way Coaching"
              fill
              className="object-cover"
              wrapperClassName="relative aspect-[4/5] rounded-sm"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Reveal>
          <Reveal delayMs={120}>
            <Eyebrow>About</Eyebrow>
            <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
              {about.whoIAm.title}
            </h2>
            <div className="mt-5 space-y-4">
              {about.whoIAm.paragraphs.slice(0, 3).map((paragraph) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="text-base leading-relaxed text-muted md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delayMs={80}>
          <CredentialsStrip items={credentials} />
        </Reveal>
      </Section>

      <Section tone="stone">
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <Reveal>
              <Eyebrow>Origin</Eyebrow>
              <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
                {about.whyIDoIt.title}
              </h2>
            </Reveal>
            <div className="mt-8 space-y-5">
              {about.whyIDoIt.paragraphs.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)}>
                  <p className="text-base leading-relaxed text-muted md:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <Reveal>
              <Eyebrow>Commitment</Eyebrow>
              <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
                {about.workWithMe.title}
              </h2>
            </Reveal>
            <div className="mt-8 space-y-5">
              {about.workWithMe.paragraphs.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)}>
                  <p className="text-base leading-relaxed text-muted md:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
              <div className="pt-2">
                <Button href="#contact" variant="secondary">
                  Start a conversation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Method */}
      <Section id="method" className="scroll-mt-header">
        <Reveal>
          <Eyebrow>Dhe Way®</Eyebrow>
          <h2 className="mt-3 max-w-5xl font-display text-3xl text-ink md:text-4xl">
            The method
          </h2>
          <p className="mt-4 max-w-5xl text-muted">{method.intro}</p>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Practice</Eyebrow>
            <h3 className="mt-3 font-display text-2xl text-ink md:text-3xl">
              {method.whatIDo.title}
            </h3>
            <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
              {method.whatIDo.body}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              {method.whatIDo.disciplines}
            </p>
          </Reveal>
          <Reveal delayMs={100}>
            <Eyebrow>DNA</Eyebrow>
            <h3 className="mt-3 font-display text-2xl text-ink md:text-3xl">
              {method.howIDoIt.title}
            </h3>
            <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
              {method.howIDoIt.intro}
            </p>
          </Reveal>
        </div>

        <DnaJourney items={method.howIDoIt.dna} />
      </Section>

      <Section tone="stone">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
          <div>
            <Reveal>
              <Eyebrow>{method.livingBestLife.eyebrow}</Eyebrow>
              <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
                {method.livingBestLife.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                {method.livingBestLife.intro}
              </p>
            </Reveal>
            <Reveal>
              <p className="mt-6 text-base leading-relaxed text-muted">
                {method.livingBestLife.framing}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {method.livingBestLife.certification}
              </p>
            </Reveal>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {method.livingBestLife.areas.map((area, index) => (
              <Reveal key={area} delayMs={index * 50}>
                <div className="border-l-2 border-sage bg-paper/70 px-5 py-4">
                  <p className="font-display text-xl text-ink">{area}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid items-end gap-8 md:grid-cols-[1fr_minmax(280px,360px)] md:gap-12 lg:grid-cols-[1fr_minmax(320px,420px)]">
          <Reveal>
            <Eyebrow>Framework</Eyebrow>
            <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
              {method.system.title}
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
              {method.system.intro}
            </p>
          </Reveal>
          <Reveal>
            <AnimatedImage
              src={images.desert}
              alt="Desert sunset silhouette"
              fill
              className="object-cover"
              wrapperClassName="relative hidden aspect-[4/3] w-full overflow-hidden rounded-sm md:block"
              sizes="(max-width: 1024px) 360px, 420px"
            />
          </Reveal>
        </div>

        <div className="mt-12 space-y-8">
          {method.system.pillars.map((pillar, index) => (
            <Reveal key={pillar.name} delayMs={index * 30}>
              <article className="grid gap-5 border-t border-ink/10 pt-8 sm:grid-cols-[120px_1fr] md:grid-cols-[140px_1fr] md:gap-8">
                <AnimatedImage
                  src={pillar.image}
                  alt={pillar.alt}
                  width={140}
                  height={140}
                  className="h-full w-full object-cover"
                  wrapperClassName="relative aspect-square w-28 overflow-hidden rounded-sm sm:w-full"
                />
                <div>
                  <p className="text-xs tracking-[0.2em] text-sage uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-ink">
                    {pillar.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted md:text-lg">
                    {pillar.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <Button href="#coaching" variant="secondary">
            Explore coaching
          </Button>
        </div>
      </Section>

      {/* Coaching */}
      <Section id="coaching" className="scroll-mt-header" tone="stone">
        <Reveal>
          <Eyebrow>{coaching.individual.label}</Eyebrow>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
            {coaching.individual.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
            {coaching.individual.body}
          </p>
          <p className="mt-3 text-sm text-muted">{coaching.individual.promoNote}</p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {coaching.individual.extra}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.sessions} delayMs={index * 60}>
              <div className="flex h-full flex-col rounded-xl border border-ink/10 bg-white p-6 shadow-[0_24px_60px_-42px_rgba(15,28,46,0.4)]">
                <p className="text-xs tracking-[0.18em] text-sage uppercase">
                  {pkg.sessions} sessions
                </p>
                <p className="mt-3 font-display text-4xl text-ink">{pkg.price}</p>
                <p className="mt-2 text-sm text-muted">{pkg.framing}</p>
                <ul className="mt-5 space-y-2 text-sm text-charcoal">
                  <li>{pkg.perSession}</li>
                  <li>{pkg.savings}</li>
                </ul>
                <div className="mt-auto pt-6">
                  <Button
                    href={pkg.stripe}
                    variant={index === 1 ? "secondary" : "primary"}
                    external
                    className="w-full"
                  >
                    Purchase {pkg.sessions} sessions
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <Reveal>
              <Eyebrow>{coaching.executive.label}</Eyebrow>
              <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
                Executive coaching for companies
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                {coaching.executive.body}
              </p>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {coaching.executive.points.map((point) => (
                <Reveal key={point.slice(0, 32)}>
                  <li className="border-l-2 border-sage pl-4 text-base leading-relaxed text-muted">
                    {point}
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-10">
              <Button href="#contact" variant="secondary">
                Request a quote
              </Button>
            </div>
          </div>
          <Reveal delayMs={100}>
            <AnimatedImage
              src={images.executive}
              alt="Executive coaching conversation in natural light"
              fill
              className="object-cover"
              wrapperClassName="relative aspect-[4/5] rounded-sm md:aspect-[4/5]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </Section>

      <Section tone="stone">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <AnimatedImage
              src={images.session}
              alt="Mentorship climb silhouette at sunset"
              fill
              className="object-cover"
              wrapperClassName="relative aspect-[5/4] rounded-sm"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Reveal>
          <Reveal delayMs={100}>
            <Eyebrow>{coaching.sessionExpect.eyebrow}</Eyebrow>
            <h2 className="mt-3 font-display text-3xl text-ink">
              {coaching.sessionExpect.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
              {coaching.sessionExpect.body}
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="ink">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl md:text-4xl">
              {coaching.discovery.title}
            </h2>
            <p className="mt-4 text-white/70">{coaching.discovery.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href={site.scheduleUrl} variant="light" external>
                Email to schedule
              </Button>
              <Button
                href="#contact"
                variant="ghost"
                className="border-white/25 text-white hover:bg-white/10"
              >
                Contact form
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Book */}
      <Section id="book" className="scroll-mt-header">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(320px,380px)_1fr] md:gap-16 lg:grid-cols-[minmax(360px,440px)_1fr]">
          <Reveal>
            <AnimatedImage
              src={images.bookCover}
              alt="Competent Leaders book cover"
              fill
              className="object-cover"
              wrapperClassName="relative mx-auto aspect-[384/495] w-full max-w-[320px] rounded-sm shadow-[0_30px_70px_-35px_rgba(15,28,46,0.55)] md:max-w-none"
              sizes="(max-width: 768px) 320px, 440px"
            />
          </Reveal>
          <Reveal delayMs={100}>
            <Eyebrow>Resource</Eyebrow>
            <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
              {book.title}
            </h2>
            <p className="mt-2 text-lg text-muted">{book.subtitle}</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              {book.body}
            </p>
            <p className="mt-4 text-sm text-muted">{book.note}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.bookUrl} variant="secondary" external>
                View on Kendall Hunt
              </Button>
              <Button href="#contact" variant="ghost">
                Ask about coaching
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="scroll-mt-header" tone="stone">
        <Reveal>
          <Eyebrow>Connect</Eyebrow>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
            {contact.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {contact.body}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delayMs={100}>
            <div className="space-y-8 lg:pt-4">
              <div>
                <p className="text-xs tracking-[0.18em] text-sage uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 block font-display text-2xl text-ink transition hover:text-sage-deep"
                >
                  {site.email}
                </a>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-sage uppercase">
                  Location
                </p>
                <p className="mt-2 text-lg text-charcoal">{site.location}</p>
                <p className="mt-1 text-sm text-muted">
                  Individual coaching is remote. Corporate work can be in person,
                  remote, or hybrid.
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-sage uppercase">
                  Discovery session
                </p>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  Prefer to talk first? Request a free 30-minute discovery
                  session by email.
                </p>
                <div className="mt-5">
                  <Button href={site.scheduleUrl} variant="secondary" external>
                    Email to schedule
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
