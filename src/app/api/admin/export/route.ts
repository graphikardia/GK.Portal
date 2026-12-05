import { isAdmin } from "@/lib/auth";
import { listMessages } from "@/lib/admin-data";

export const runtime = "nodejs";

/** CSV export of every enquiry (for a spreadsheet or CRM). */
export async function GET() {
  if (!(await isAdmin())) return new Response("Not signed in", { status: 401 });
  const esc = (v: unknown) => {
    let s = String(v ?? "");
    if (/^[=+\-@]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
    return `"${s.replace(/"/g, '""')}"`;
  };
  const rows = await listMessages();
  const csv = [
    ["date", "site", "name", "email", "organisation", "topic", "message", "page", "read", "starred"].join(","),
    ...rows.map((m) => [new Date(m.created_at).toISOString(), m.site, m.name, m.email, m.org, m.topic, m.message, m.page, m.read, m.starred].map(esc).join(",")),
  ].join("\n");
  return new Response(csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="enquiries-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" },
  });
}
