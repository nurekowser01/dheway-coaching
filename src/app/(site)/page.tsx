import { connection } from "next/server";
import { SiteCanvas } from "@/components/SiteCanvas";
import { getSiteContent } from "@/lib/db";

export const instant = false;

export default async function HomePage() {
  await connection();
  const content = await getSiteContent();
  return <SiteCanvas content={content} mode="public" />;
}
