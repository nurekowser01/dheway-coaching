import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { requireAdminSession } from "@/lib/admin-auth";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

const SLOT_PATHS: Record<string, string> = {
  hero: "site/hero.webp",
  headshot: "site/headshot.webp",
  origin: "site/origin.webp",
  desert: "site/desert.webp",
  executive: "site/executive.webp",
  session: "site/session.webp",
  bookCover: "site/book-cover.webp",
};

export async function POST(request: Request) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get("file");
  const slot = String(form.get("slot") || "");
  const pathnameOverride = String(form.get("pathname") || "");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file." }, { status: 400 });
  }

  if (!ALLOWED.has(file.type)) {
    return NextResponse.json(
      { error: "Only JPEG, PNG, and WebP images are allowed." },
      { status: 400 },
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "File exceeds the 5 MB upload limit." },
      { status: 400 },
    );
  }

  const safeOverride = pathnameOverride
    .replace(/^\/*/, "")
    .replace(/\.\./g, "");
  const pathname =
    (safeOverride.startsWith("site/") ? safeOverride : "") ||
    SLOT_PATHS[slot] ||
    `site/uploads/${Date.now()}.webp`;

  try {
    const input = Buffer.from(await file.arrayBuffer());
    const compressed = await sharp(input)
      .rotate()
      .resize({
        width: 1920,
        height: 1920,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 78 })
      .toBuffer();

    const blob = await put(pathname, compressed, {
      access: "public",
      contentType: "image/webp",
      addRandomSuffix: false,
      allowOverwrite: true,
    });

    return NextResponse.json({
      url: blob.url,
      pathname: blob.pathname,
      size: compressed.byteLength,
    });
  } catch (error) {
    console.error("Upload failed:", error);
    return NextResponse.json(
      { error: "Failed to process or upload image." },
      { status: 500 },
    );
  }
}
