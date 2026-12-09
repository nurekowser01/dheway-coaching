"use client";

import { useMemo, useState } from "react";
import type { SiteContent, SiteImages } from "@/lib/site-content";

type Props = {
  initialContent: SiteContent;
};

const IMAGE_SLOTS: { key: keyof SiteImages; label: string }[] = [
  { key: "hero", label: "Hero background" },
  { key: "headshot", label: "About headshot" },
  { key: "desert", label: "System Explained image" },
  { key: "executive", label: "Executive coaching image" },
  { key: "session", label: "Session expect image" },
  { key: "bookCover", label: "Book cover" },
];

function Field({
  label,
  value,
  onChange,
  multiline = false,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <label className="block text-sm text-charcoal">
      <span className="mb-1.5 block font-medium">{label}</span>
      {multiline ? (
        <textarea
          value={value}
          rows={rows}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-ink/15 bg-white px-3 py-2.5 text-ink outline-none focus:border-sage"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-ink/15 bg-white px-3 py-2.5 text-ink outline-none focus:border-sage"
        />
      )}
    </label>
  );
}

function ParagraphList({
  label,
  values,
  onChange,
}: {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-charcoal">{label}</p>
      {values.map((value, index) => (
        <textarea
          key={`${label}-${index}`}
          value={value}
          rows={3}
          onChange={(e) => {
            const next = [...values];
            next[index] = e.target.value;
            onChange(next);
          }}
          className="w-full border border-ink/15 bg-white px-3 py-2.5 text-ink outline-none focus:border-sage"
        />
      ))}
    </div>
  );
}

export function AdminEditor({ initialContent }: Props) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);

  const credentialsText = useMemo(
    () => content.credentials.join(" · "),
    [content.credentials],
  );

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
      setStatus("Saved.");
    } catch {
      setStatus("Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function uploadImage(slot: keyof SiteImages, file: File) {
    setUploading(slot);
    setStatus("");
    try {
      const form = new FormData();
      form.set("file", file);
      form.set("slot", slot);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: form,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus(data.error || "Upload failed.");
        return;
      }
      setContent((prev) => ({
        ...prev,
        images: { ...prev.images, [slot]: data.url },
      }));
      setStatus(`${slot} uploaded. Click Save to publish URL changes.`);
    } catch {
      setStatus("Upload failed.");
    } finally {
      setUploading(null);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 md:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-sage uppercase">
            Admin
          </p>
          <h1 className="mt-2 font-display text-3xl text-ink md:text-4xl">
            Site content
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Edit copy and replace images. Uploads are compressed to WebP (max 5
            MB original). Save to publish text and image URLs.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/"
            className="border border-ink/15 px-4 py-2 text-sm text-ink hover:bg-stone"
          >
            View site
          </a>
          <button
            type="button"
            onClick={logout}
            className="border border-ink/15 px-4 py-2 text-sm text-ink hover:bg-stone"
          >
            Log out
          </button>
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="bg-ink px-4 py-2 text-sm text-white hover:bg-ink-soft disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>

      {status ? (
        <p className="mt-4 border border-sage/30 bg-stone px-4 py-3 text-sm text-ink">
          {status}
        </p>
      ) : null}

      <section className="mt-10 space-y-4 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl text-ink">Images</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {IMAGE_SLOTS.map((slot) => (
            <div key={slot.key} className="border border-ink/10 bg-white p-4">
              <p className="text-sm font-medium text-charcoal">{slot.label}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={content.images[slot.key]}
                alt={slot.label}
                className="mt-3 h-40 w-full object-cover"
              />
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="mt-3 block w-full text-sm"
                disabled={uploading === slot.key}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void uploadImage(slot.key, file);
                  e.currentTarget.value = "";
                }}
              />
              {uploading === slot.key ? (
                <p className="mt-2 text-xs text-muted">Compressing & uploading…</p>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 space-y-4 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl text-ink">Hero</h2>
        <div className="grid gap-4">
          <Field
            label="Brand"
            value={content.hero.brand}
            onChange={(brand) =>
              setContent((prev) => ({ ...prev, hero: { ...prev.hero, brand } }))
            }
          />
          <Field
            label="Eyebrow"
            value={content.hero.eyebrow}
            onChange={(eyebrow) =>
              setContent((prev) => ({
                ...prev,
                hero: { ...prev.hero, eyebrow },
              }))
            }
          />
          <Field
            label="Support line"
            value={content.hero.support}
            multiline
            onChange={(support) =>
              setContent((prev) => ({
                ...prev,
                hero: { ...prev.hero, support },
              }))
            }
          />
          <Field
            label="Credentials (separate with · )"
            value={credentialsText}
            onChange={(value) =>
              setContent((prev) => ({
                ...prev,
                credentials: value
                  .split("·")
                  .map((part) => part.trim())
                  .filter(Boolean),
              }))
            }
          />
        </div>
      </section>

      <section className="mt-10 space-y-6 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl text-ink">About</h2>
        <Field
          label="Who I Am title"
          value={content.about.whoIAm.title}
          onChange={(title) =>
            setContent((prev) => ({
              ...prev,
              about: {
                ...prev.about,
                whoIAm: { ...prev.about.whoIAm, title },
              },
            }))
          }
        />
        <ParagraphList
          label="Who I Am paragraphs"
          values={content.about.whoIAm.paragraphs}
          onChange={(paragraphs) =>
            setContent((prev) => ({
              ...prev,
              about: {
                ...prev.about,
                whoIAm: { ...prev.about.whoIAm, paragraphs },
              },
            }))
          }
        />
        <Field
          label="Why I Do It title"
          value={content.about.whyIDoIt.title}
          onChange={(title) =>
            setContent((prev) => ({
              ...prev,
              about: {
                ...prev.about,
                whyIDoIt: { ...prev.about.whyIDoIt, title },
              },
            }))
          }
        />
        <ParagraphList
          label="Why I Do It paragraphs"
          values={content.about.whyIDoIt.paragraphs}
          onChange={(paragraphs) =>
            setContent((prev) => ({
              ...prev,
              about: {
                ...prev.about,
                whyIDoIt: { ...prev.about.whyIDoIt, paragraphs },
              },
            }))
          }
        />
        <Field
          label="Work With Me title"
          value={content.about.workWithMe.title}
          onChange={(title) =>
            setContent((prev) => ({
              ...prev,
              about: {
                ...prev.about,
                workWithMe: { ...prev.about.workWithMe, title },
              },
            }))
          }
        />
        <ParagraphList
          label="Work With Me paragraphs"
          values={content.about.workWithMe.paragraphs}
          onChange={(paragraphs) =>
            setContent((prev) => ({
              ...prev,
              about: {
                ...prev.about,
                workWithMe: { ...prev.about.workWithMe, paragraphs },
              },
            }))
          }
        />
      </section>

      <section className="mt-10 space-y-4 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl text-ink">Method</h2>
        <Field
          label="Method intro"
          value={content.method.intro}
          multiline
          onChange={(intro) =>
            setContent((prev) => ({
              ...prev,
              method: { ...prev.method, intro },
            }))
          }
        />
        <Field
          label="What I Do title"
          value={content.method.whatIDo.title}
          onChange={(title) =>
            setContent((prev) => ({
              ...prev,
              method: {
                ...prev.method,
                whatIDo: { ...prev.method.whatIDo, title },
              },
            }))
          }
        />
        <Field
          label="What I Do body"
          value={content.method.whatIDo.body}
          multiline
          onChange={(body) =>
            setContent((prev) => ({
              ...prev,
              method: {
                ...prev.method,
                whatIDo: { ...prev.method.whatIDo, body },
              },
            }))
          }
        />
        <Field
          label="Disciplines"
          value={content.method.whatIDo.disciplines}
          multiline
          onChange={(disciplines) =>
            setContent((prev) => ({
              ...prev,
              method: {
                ...prev.method,
                whatIDo: { ...prev.method.whatIDo, disciplines },
              },
            }))
          }
        />
        <Field
          label="How I Do It intro"
          value={content.method.howIDoIt.intro}
          multiline
          onChange={(intro) =>
            setContent((prev) => ({
              ...prev,
              method: {
                ...prev.method,
                howIDoIt: { ...prev.method.howIDoIt, intro },
              },
            }))
          }
        />
        <Field
          label="Living Best Life title"
          value={content.method.livingBestLife.title}
          onChange={(title) =>
            setContent((prev) => ({
              ...prev,
              method: {
                ...prev.method,
                livingBestLife: { ...prev.method.livingBestLife, title },
              },
            }))
          }
        />
        <Field
          label="Living Best Life intro"
          value={content.method.livingBestLife.intro}
          multiline
          onChange={(intro) =>
            setContent((prev) => ({
              ...prev,
              method: {
                ...prev.method,
                livingBestLife: { ...prev.method.livingBestLife, intro },
              },
            }))
          }
        />
        <Field
          label="System Explained title"
          value={content.method.system.title}
          onChange={(title) =>
            setContent((prev) => ({
              ...prev,
              method: {
                ...prev.method,
                system: { ...prev.method.system, title },
              },
            }))
          }
        />
        <Field
          label="System Explained intro"
          value={content.method.system.intro}
          multiline
          onChange={(intro) =>
            setContent((prev) => ({
              ...prev,
              method: {
                ...prev.method,
                system: { ...prev.method.system, intro },
              },
            }))
          }
        />
      </section>

      <section className="mt-10 space-y-4 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl text-ink">Coaching</h2>
        <Field
          label="Individual label"
          value={content.coaching.individual.label}
          onChange={(label) =>
            setContent((prev) => ({
              ...prev,
              coaching: {
                ...prev.coaching,
                individual: { ...prev.coaching.individual, label },
              },
            }))
          }
        />
        <Field
          label="Individual title"
          value={content.coaching.individual.title}
          onChange={(title) =>
            setContent((prev) => ({
              ...prev,
              coaching: {
                ...prev.coaching,
                individual: { ...prev.coaching.individual, title },
              },
            }))
          }
        />
        <Field
          label="Individual body"
          value={content.coaching.individual.body}
          multiline
          onChange={(body) =>
            setContent((prev) => ({
              ...prev,
              coaching: {
                ...prev.coaching,
                individual: { ...prev.coaching.individual, body },
              },
            }))
          }
        />
        <Field
          label="Promo note"
          value={content.coaching.individual.promoNote}
          multiline
          rows={2}
          onChange={(promoNote) =>
            setContent((prev) => ({
              ...prev,
              coaching: {
                ...prev.coaching,
                individual: { ...prev.coaching.individual, promoNote },
              },
            }))
          }
        />
        <Field
          label="Extra"
          value={content.coaching.individual.extra}
          multiline
          onChange={(extra) =>
            setContent((prev) => ({
              ...prev,
              coaching: {
                ...prev.coaching,
                individual: { ...prev.coaching.individual, extra },
              },
            }))
          }
        />
        <Field
          label="Executive body"
          value={content.coaching.executive.body}
          multiline
          onChange={(body) =>
            setContent((prev) => ({
              ...prev,
              coaching: {
                ...prev.coaching,
                executive: { ...prev.coaching.executive, body },
              },
            }))
          }
        />
        <Field
          label="Discovery title"
          value={content.coaching.discovery.title}
          onChange={(title) =>
            setContent((prev) => ({
              ...prev,
              coaching: {
                ...prev.coaching,
                discovery: { ...prev.coaching.discovery, title },
              },
            }))
          }
        />
        <Field
          label="Discovery body"
          value={content.coaching.discovery.body}
          multiline
          onChange={(body) =>
            setContent((prev) => ({
              ...prev,
              coaching: {
                ...prev.coaching,
                discovery: { ...prev.coaching.discovery, body },
              },
            }))
          }
        />
      </section>

      <section className="mt-10 space-y-4 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl text-ink">Book & Contact</h2>
        <Field
          label="Book title"
          value={content.book.title}
          onChange={(title) =>
            setContent((prev) => ({
              ...prev,
              book: { ...prev.book, title },
            }))
          }
        />
        <Field
          label="Book subtitle"
          value={content.book.subtitle}
          onChange={(subtitle) =>
            setContent((prev) => ({
              ...prev,
              book: { ...prev.book, subtitle },
            }))
          }
        />
        <Field
          label="Book body"
          value={content.book.body}
          multiline
          onChange={(body) =>
            setContent((prev) => ({
              ...prev,
              book: { ...prev.book, body },
            }))
          }
        />
        <Field
          label="Contact title"
          value={content.contact.title}
          onChange={(title) =>
            setContent((prev) => ({
              ...prev,
              contact: { ...prev.contact, title },
            }))
          }
        />
        <Field
          label="Contact body"
          value={content.contact.body}
          multiline
          onChange={(body) =>
            setContent((prev) => ({
              ...prev,
              contact: { ...prev.contact, body },
            }))
          }
        />
        <Field
          label="Email"
          value={content.site.email}
          onChange={(email) =>
            setContent((prev) => ({
              ...prev,
              site: { ...prev.site, email },
            }))
          }
        />
        <Field
          label="Location"
          value={content.site.location}
          onChange={(location) =>
            setContent((prev) => ({
              ...prev,
              site: { ...prev.site, location },
            }))
          }
        />
      </section>

      <div className="mt-10 flex justify-end border-t border-ink/10 pt-6">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="bg-ink px-5 py-3 text-sm text-white hover:bg-ink-soft disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
      </div>
    </div>
  );
}
