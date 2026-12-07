"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type AnimatedImageProps = Omit<ImageProps, "className"> & {
  className?: string;
  wrapperClassName?: string;
  zoomFrom?: number;
};

export function AnimatedImage({
  className = "",
  wrapperClassName = "",
  zoomFrom = 1.06,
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

  return (
    <div ref={ref} className={`overflow-hidden ${wrapperClassName}`}>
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
    </div>
  );
}
