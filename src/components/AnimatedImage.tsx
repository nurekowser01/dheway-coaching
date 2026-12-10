"use client";

import Image, { type ImageProps } from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type AnimatedImageProps = Omit<ImageProps, "className"> & {
  className?: string;
  wrapperClassName?: string;
  zoomFrom?: number;
  overlay?: ReactNode;
};

export function AnimatedImage({
  className = "",
  wrapperClassName = "",
  zoomFrom = 1.06,
  overlay,
  alt,
  ...props
}: AnimatedImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(media.matches);
    const onChange = () => setReduceMotion(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion]);

  // Do not hardcode `relative` ahead of wrapperClassName: Tailwind keeps one
  // `position` utility, and `relative` was winning over hero's `absolute inset-0`,
  // collapsing the fill image to height 0.
  const positionClass = /\b(?:absolute|fixed|sticky|relative)\b/.test(
    wrapperClassName,
  )
    ? ""
    : "relative";

  return (
    <div
      ref={ref}
      className={`${positionClass} overflow-hidden ${wrapperClassName}`.trim()}
    >
      <Image
        alt={alt}
        {...props}
        className={`img-motion ${visible || reduceMotion ? "is-visible" : ""} ${className}`}
        style={
          reduceMotion
            ? undefined
            : ({
                ["--img-zoom-from" as string]: String(zoomFrom),
              } as CSSProperties)
        }
      />
      {overlay}
    </div>
  );
}
