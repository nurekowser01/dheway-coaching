import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light";

const variants: Record<Variant, string> = {
  primary:
    "bg-sage text-white hover:bg-sage-deep shadow-[0_10px_30px_-16px_rgba(15,28,46,0.55)]",
  secondary:
    "bg-ink text-white hover:bg-ink-soft shadow-[0_10px_30px_-16px_rgba(15,28,46,0.55)]",
  ghost:
    "border border-ink/20 text-ink hover:border-ink/40 hover:bg-stone/60",
  light:
    "bg-white/95 text-ink hover:bg-white shadow-[0_10px_30px_-16px_rgba(15,28,46,0.45)]",
};

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
};

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
  type?: never;
  onClick?: never;
};

type ButtonAsButton = CommonProps & {
  href?: never;
  external?: never;
  type?: "button" | "submit";
  onClick?: () => void;
};

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const {
    children,
    className = "",
    variant = "primary",
  } = props;

  const classes = `inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }

    if (props.href.startsWith("#") || props.href.startsWith("mailto:")) {
      return (
        <a href={props.href} className={classes}>
          {children}
        </a>
      );
    }

    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
