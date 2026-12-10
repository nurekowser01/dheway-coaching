import { credentials as defaultCredentials } from "@/lib/content";

export function CredentialsStrip({
  items = [...defaultCredentials],
}: {
  items?: string[];
}) {
  return (
    <div className="mt-12 flex items-center gap-5 md:mt-14 md:gap-8">
      <span className="hidden h-px flex-1 bg-sage/20 sm:block" aria-hidden />
      <ul className="flex flex-wrap items-center justify-center gap-y-3 text-center">
        {items.map((item, index) => (
          <li key={item} className="flex items-center">
            {index > 0 ? (
              <span
                className="mx-3 h-3.5 w-px shrink-0 bg-sage/35 md:mx-5 md:h-4"
                aria-hidden
              />
            ) : null}
            <span
              className="animate-fade-rise font-display text-sm font-medium tracking-[0.02em] text-ink md:text-base"
              style={{ animationDelay: `${0.08 + index * 0.07}s` }}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
      <span className="hidden h-px flex-1 bg-sage/20 sm:block" aria-hidden />
    </div>
  );
}
