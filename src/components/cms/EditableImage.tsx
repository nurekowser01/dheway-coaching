"use client";

import { useRef, useState } from "react";
import { AnimatedImage } from "@/components/AnimatedImage";

type Props = {
  src: string;
  alt: string;
  editing?: boolean;
  onReplace?: (file: File) => Promise<void> | void;
  className?: string;
  wrapperClassName?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  zoomFrom?: number;
};

export function EditableImage({
  src,
  alt,
  editing = false,
  onReplace,
  className,
  wrapperClassName = "",
  fill,
  width,
  height,
  sizes,
  priority,
  zoomFrom,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const overlay =
    editing && onReplace ? (
      <>
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="absolute inset-0 z-10 flex items-center justify-center bg-ink/0 text-sm font-medium text-white opacity-0 transition hover:bg-ink/45 hover:opacity-100 focus:bg-ink/45 focus:opacity-100"
        >
          {busy ? "Uploading…" : "Replace image"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.currentTarget.value = "";
            if (!file) return;
            setBusy(true);
            try {
              await onReplace(file);
            } finally {
              setBusy(false);
            }
          }}
        />
      </>
    ) : undefined;

  return (
    <AnimatedImage
      src={src}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      zoomFrom={zoomFrom}
      className={className}
      wrapperClassName={wrapperClassName}
      overlay={overlay}
    />
  );
}
