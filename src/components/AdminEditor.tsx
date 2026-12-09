"use client";

import { useState } from "react";
import { SiteCanvas, type CanvasMode } from "@/components/SiteCanvas";
import type { SiteContent } from "@/lib/site-content";

type Props = {
  initialContent: SiteContent;
};

export function AdminEditor({ initialContent }: Props) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [mode, setMode] = useState<Exclude<CanvasMode, "public">>("edit");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  async function save() {
    setSaving(true);
    setStatus("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus(data.error || "Save failed.");
        return;
      }
      setContent(data.content);
      setDirty(false);
      setStatus("Saved. Public site updated.");
    } catch {
      setStatus("Save failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper">
      <div className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-8">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-sage uppercase">
              Visual editor
            </p>
            <p className="text-sm text-muted">
              {mode === "edit"
                ? "Click text to edit · hover images to replace · use Add/Delete on lists"
                : "Preview mode — editor chrome hidden"}
              {dirty ? " · unsaved changes" : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMode((m) => (m === "edit" ? "preview" : "edit"))}
              className="border border-ink/15 px-3 py-2 text-sm text-ink hover:bg-stone"
            >
              {mode === "edit" ? "Preview" : "Back to edit"}
            </button>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="border border-ink/15 px-3 py-2 text-sm text-ink hover:bg-stone"
            >
              Live site
            </a>
            <button
              type="button"
              onClick={logout}
              className="border border-ink/15 px-3 py-2 text-sm text-ink hover:bg-stone"
            >
              Log out
            </button>
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="bg-ink px-4 py-2 text-sm text-white hover:bg-ink-soft disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
        {status ? (
          <p className="border-t border-sage/20 bg-stone px-5 py-2 text-center text-sm text-ink md:px-8">
            {status}
          </p>
        ) : null}
      </div>

      <SiteCanvas
        content={content}
        mode={mode}
        onChange={(next) => {
          setContent(next);
          setDirty(true);
          setStatus("");
        }}
        onStatus={setStatus}
      />
    </div>
  );
}
