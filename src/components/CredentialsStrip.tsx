import { credentials as defaultCredentials } from "@/lib/content";

export function CredentialsStrip({
  items = [...defaultCredentials],
}: {
  items?: string[];
}) {
  return (
    <div className="mt-12 flex items-center gap-4 md:mt-14 md:gap-6">
      <span className="hidden h-px flex-1 bg-sage/30 sm:block" aria-hidden />
      <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center sm:gap-x-4">
        {items.map((item, index) => (
          <li key={item} className="flex items-center gap-3 sm:gap-4">
            {index > 0 ? (
              <span className="text-sage/50" aria-hidden>
                ·
              </span>
            ) : null}
            <span className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase md:text-xs">
              {item}
            </span>
          </li>
        ))}
      </ul>
      <span className="hidden h-px flex-1 bg-sage/30 sm:block" aria-hidden />
    </div>
  );
}
