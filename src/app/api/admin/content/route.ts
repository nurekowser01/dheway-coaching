import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { getSiteContent, hasDatabase, saveSiteContent } from "@/lib/db";
import type { SiteContent } from "@/lib/site-content";

export async function GET() {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const content = await getSiteContent();
  return NextResponse.json({ content, hasDatabase: hasDatabase() });
}

export async function PUT(request: Request) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!hasDatabase()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 },
    );
  }

  const body = (await request.json().catch(() => null)) as {
    content?: SiteContent;
  } | null;

  if (!body?.content) {
    return NextResponse.json({ error: "Missing content payload." }, { status: 400 });
  }

  try {
    const saved = await saveSiteContent(body.content);
    return NextResponse.json({ content: saved });
  } catch (error) {
    console.error("Save content failed:", error);
    return NextResponse.json(
      { error: "Failed to save content." },
      { status: 500 },
    );
  }
}
