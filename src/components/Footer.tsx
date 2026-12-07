import { nav, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-ink/10 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-script text-3xl text-stone">{site.brand.toLowerCase()}</p>
          <p className="mt-2 font-display text-xl tracking-wide">{site.name}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            {site.tagline}. Life, executive, and spiritual coaching with the Dhe Way® system.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-white/80 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">
            Connect
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="transition-colors hover:text-white"
              >
                {site.email}
              </a>
            </li>
            <li>{site.location}</li>
            <li>
              <a
                href={site.bookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Competent Leaders (Kendall Hunt)
              </a>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3 text-xs tracking-wide text-white/50 uppercase">
            <a href={site.social.instagram} className="hover:text-white/80">
              Instagram
            </a>
            <a href={site.social.x} className="hover:text-white/80">
              X
            </a>
            <a href={site.social.tiktok} className="hover:text-white/80">
              TikTok
            </a>
            <a href={site.social.youtube} className="hover:text-white/80">
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/45 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© 2026 Dhe Way® Coaching. All rights reserved.</p>
          <p>Remote coaching worldwide · Based in Denver, CO</p>
        </div>
      </div>
    </footer>
  );
}
