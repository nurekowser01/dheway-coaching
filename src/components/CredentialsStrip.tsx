import type { ReactNode } from "react";
import { credentials as defaultCredentials } from "@/lib/content";

type CredentialVisual = {
  color: string;
  icon: ReactNode;
};

function iconFor(label: string): CredentialVisual {
  const key = label.toLowerCase();

  if (key.includes("icf") || key.includes("federation")) {
    return {
      color: "#3b6ea5",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l2.1 4.26L19 8.1l-3.45 3.36L16.2 16.5 12 14.28 7.8 16.5l.65-5.04L5 8.1l4.9-.84L12 3z"
        />
      ),
    };
  }

  if (key.includes("gallup") || key.includes("strength")) {
    return {
      color: "#c28b2a",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 17V11M10 17V7M15 17v-4M19 17V5"
        />
      ),
    };
  }

  if (key.includes("heart")) {
    return {
      color: "#c45b6a",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 19s-7-4.35-7-9.2A3.8 3.8 0 0 1 12 7.2a3.8 3.8 0 0 1 7 2.6C19 14.65 12 19 12 19z"
        />
      ),
    };
  }

  if (key.includes("hour") || key.includes("hrs")) {
    return {
      color: "#5f7a6a",
      icon: (
        <>
          <circle cx="12" cy="12" r="7.25" />
          <path strokeLinecap="round" d="M12 8.5V12l2.5 1.75" />
        </>
      ),
    };
  }

  if (key.includes("countr") || key.includes("global") || key.includes("world")) {
    return {
      color: "#2f8f9a",
      icon: (
        <>
          <circle cx="12" cy="12" r="7.25" />
          <path
            strokeLinecap="round"
            d="M4.75 12h14.5M12 4.75c2.2 2.4 2.2 12.1 0 14.5M12 4.75c-2.2 2.4-2.2 12.1 0 14.5"
          />
        </>
      ),
    };
  }

  return {
    color: "#5f7a6a",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.5 11.5 11 14l4.5-5.5M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"
      />
    ),
  };
}

export function CredentialsStrip({
  items = [...defaultCredentials],
}: {
  items?: string[];
}) {
  return (
    <div className="mt-12 flex items-center gap-5 md:mt-14 md:gap-8">
      <span className="hidden h-px flex-1 bg-sage/20 sm:block" aria-hidden />
      <ul className="flex flex-wrap items-center justify-center gap-y-3 text-center">
        {items.map((item, index) => {
          const visual = iconFor(item);
          return (
            <li key={item} className="flex items-center">
              {index > 0 ? (
                <span
                  className="mx-3 h-3.5 w-px shrink-0 bg-sage/35 md:mx-5 md:h-4"
                  aria-hidden
                />
              ) : null}
              <span
                className="animate-fade-rise inline-flex items-center gap-2"
                style={{ animationDelay: `${0.08 + index * 0.07}s` }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={visual.color}
                  strokeWidth="1.75"
                  className="shrink-0 md:h-[18px] md:w-[18px]"
                  aria-hidden
                >
                  {visual.icon}
                </svg>
                <span className="font-display text-sm font-medium tracking-[0.02em] text-ink md:text-base">
                  {item}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <span className="hidden h-px flex-1 bg-sage/20 sm:block" aria-hidden />
    </div>
  );
}
