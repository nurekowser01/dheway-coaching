import { get, put } from "@vercel/blob";
import { neon } from "@neondatabase/serverless";
import {
  getDefaultSiteContent,
  type SiteContent,
} from "@/lib/site-content";

const CONTENT_ID = "default";
const BLOB_CONTENT_PATH = "cms/site-content.json";

type LifeArea = { title: string; image: string };

function normalizeLifeAreas(
  stored: unknown,
  defaults: LifeArea[],
): LifeArea[] {
  const list = Array.isArray(stored) ? stored : defaults;
  return list.map((item, index) => {
    const fallback = defaults[index] ?? defaults[0];
    if (typeof item === "string") {
      return {
        title: item,
        image: fallback?.image ?? "/images/areas/relationships.jpg",
      };
    }
    const obj = item as { title?: string; image?: string };
    return {
      title: obj.title ?? fallback?.title ?? "Area",
      image:
        obj.image ||
        fallback?.image ||
        "/images/areas/relationships.jpg",
    };
  });
}

function getSql() {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;
  return neon(url);
}

function mergeContent(stored: Partial<SiteContent> | null | undefined): SiteContent {
  const defaults = getDefaultSiteContent();
  if (!stored) return defaults;

  return {
    ...defaults,
    ...stored,
    site: { ...defaults.site, ...stored.site },
    hero: { ...defaults.hero, ...stored.hero },
    about: {
      whoIAm: {
        ...defaults.about.whoIAm,
        ...stored.about?.whoIAm,
        paragraphs:
          stored.about?.whoIAm?.paragraphs ?? defaults.about.whoIAm.paragraphs,
      },
      whyIDoIt: {
        ...defaults.about.whyIDoIt,
        ...stored.about?.whyIDoIt,
        paragraphs:
          stored.about?.whyIDoIt?.paragraphs ??
          defaults.about.whyIDoIt.paragraphs,
      },
      workWithMe: {
        ...defaults.about.workWithMe,
        ...stored.about?.workWithMe,
        paragraphs:
          stored.about?.workWithMe?.paragraphs ??
          defaults.about.workWithMe.paragraphs,
      },
    },
    method: {
      ...defaults.method,
      ...stored.method,
      whatIDo: { ...defaults.method.whatIDo, ...stored.method?.whatIDo },
      howIDoIt: {
        ...defaults.method.howIDoIt,
        ...stored.method?.howIDoIt,
        dna: (stored.method?.howIDoIt?.dna ?? defaults.method.howIDoIt.dna).map(
          (item, index) => {
            const fallback = defaults.method.howIDoIt.dna[index];
            return {
              title: item.title ?? fallback?.title ?? "DNA",
              detail: item.detail ?? fallback?.detail ?? "",
              image:
                item.image ||
                fallback?.image ||
                "/images/dna/research.jpg",
            };
          },
        ),
      },
      livingBestLife: {
        ...defaults.method.livingBestLife,
        ...stored.method?.livingBestLife,
        areas: normalizeLifeAreas(
          stored.method?.livingBestLife?.areas,
          defaults.method.livingBestLife.areas,
        ),
      },
      system: {
        ...defaults.method.system,
        ...stored.method?.system,
        pillars:
          stored.method?.system?.pillars ?? defaults.method.system.pillars,
      },
    },
    packages: stored.packages ?? defaults.packages,
    coaching: {
      ...defaults.coaching,
      ...stored.coaching,
      individual: {
        ...defaults.coaching.individual,
        ...stored.coaching?.individual,
      },
      executive: {
        ...defaults.coaching.executive,
        ...stored.coaching?.executive,
        points:
          stored.coaching?.executive?.points ??
          defaults.coaching.executive.points,
      },
      discovery: {
        ...defaults.coaching.discovery,
        ...stored.coaching?.discovery,
      },
      sessionExpect: {
        ...defaults.coaching.sessionExpect,
        ...stored.coaching?.sessionExpect,
      },
    },
    book: { ...defaults.book, ...stored.book },
    contact: { ...defaults.contact, ...stored.contact },
    images: { ...defaults.images, ...stored.images },
    credentials: stored.credentials ?? defaults.credentials,
  };
}

export async function ensureContentTable() {
  const sql = getSql();
  if (!sql) return false;

  await sql`
    CREATE TABLE IF NOT EXISTS site_content (
      id TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  return true;
}

async function readFromBlob(): Promise<SiteContent | null> {
  try {
    const result = await get(BLOB_CONTENT_PATH, { access: "public" });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as SiteContent;
  } catch {
    return null;
  }
}

async function writeToBlob(data: SiteContent) {
  await put(BLOB_CONTENT_PATH, JSON.stringify(data, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

export async function getSiteContent(): Promise<SiteContent> {
  const sql = getSql();

  if (sql) {
    try {
      await ensureContentTable();
      const rows = await sql`
        SELECT data FROM site_content WHERE id = ${CONTENT_ID} LIMIT 1
      `;
      if (!rows.length) {
        const defaults = getDefaultSiteContent();
        await sql`
          INSERT INTO site_content (id, data)
          VALUES (${CONTENT_ID}, ${JSON.stringify(defaults)}::jsonb)
          ON CONFLICT (id) DO NOTHING
        `;
        return defaults;
      }
      return mergeContent(rows[0].data as SiteContent);
    } catch (error) {
      console.error("Failed to load site content from Neon:", error);
    }
  }

  const fromBlob = await readFromBlob();
  return mergeContent(fromBlob);
}

export async function saveSiteContent(data: SiteContent): Promise<SiteContent> {
  const sql = getSql();

  if (sql) {
    await ensureContentTable();
    await sql`
      INSERT INTO site_content (id, data, updated_at)
      VALUES (${CONTENT_ID}, ${JSON.stringify(data)}::jsonb, NOW())
      ON CONFLICT (id)
      DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
    `;
  }

  // Always mirror to Blob so content survives when Neon secrets aren't local
  await writeToBlob(data);
  return data;
}

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL?.trim()) || Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}
