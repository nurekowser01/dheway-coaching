export async function uploadAdminImage(file: File, pathname: string) {
  const form = new FormData();
  form.set("file", file);
  form.set("pathname", pathname);
  const res = await fetch("/api/admin/upload", {
    method: "POST",
    body: form,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Upload failed.");
  }
  return data.url as string;
}

export function pillarPath(name: string, index: number) {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `site/pillars/${slug || `pillar-${index}`}.webp`;
}
