"use client";

import { useEffect, useRef } from "react";

type Props = {
  value: string;
  onChange?: (value: string) => void;
  as?: "p" | "h1" | "h2" | "h3" | "span" | "li";
  className?: string;
  editing?: boolean;
  multiline?: boolean;
  placeholder?: string;
};

export function EditableText({
  value,
  onChange,
  as: Tag = "p",
  className = "",
  editing = false,
  multiline = false,
  placeholder = "Click to edit…",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!editing || !ref.current) return;
    if (ref.current.innerText !== value) {
      ref.current.innerText = value || "";
    }
  }, [value, editing]);

  if (!editing || !onChange) {
    return <Tag className={className}>{value}</Tag>;
  }

  return (
    <Tag
      ref={ref as never}
      className={`outline-none ring-sage/40 focus:ring-2 rounded-sm empty:before:text-muted empty:before:content-[attr(data-placeholder)] ${className}`}
      contentEditable
      suppressContentEditableWarning
      data-placeholder={placeholder}
      onBlur={(e) => {
        const next = (e.currentTarget as HTMLElement).innerText.trim();
        if (next !== value) onChange(next);
      }}
      onKeyDown={(e) => {
        if (!multiline && e.key === "Enter") {
          e.preventDefault();
          (e.currentTarget as HTMLElement).blur();
        }
      }}
    >
      {value}
    </Tag>
  );
}
