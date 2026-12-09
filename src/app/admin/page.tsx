import { connection } from "next/server";
import { redirect } from "next/navigation";
import { AdminEditor } from "@/components/AdminEditor";
import { getAdminSession } from "@/lib/admin-auth";
import { getSiteContent } from "@/lib/db";

export const instant = false;

export default async function AdminPage() {
  await connection();
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const content = await getSiteContent();
  return <AdminEditor initialContent={content} />;
}
