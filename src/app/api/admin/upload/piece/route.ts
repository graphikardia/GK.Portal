import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { sameOrigin } from "@/lib/http";
import { GITHUB_MODE, type Site } from "@/lib/store";
import { putPiece, REPOS } from "@/lib/github";
import { PIECE_BYTES } from "@/lib/admin-data";

export const runtime = "nodejs";

/** One piece of a large upload (GitHub mode only). Signed-in admin, same-origin, at most 3 MB. */
export async function POST(req: Request) {
  if (!GITHUB_MODE) return NextResponse.json({ error: "Not used on this server" }, { status: 404 });
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (!(await sameOrigin())) return NextResponse.json({ error: "Bad origin" }, { status: 403 });
  const site: Site = new URL(req.url).searchParams.get("site") === "gk" ? "gk" : "graphikardia";
  const buf = Buffer.from(await req.arrayBuffer());
  if (buf.length === 0 || buf.length > PIECE_BYTES) return NextResponse.json({ error: "Bad piece" }, { status: 413 });
  try {
    return NextResponse.json({ ok: true, sha: await putPiece(REPOS[site], buf) });
  } catch (e) {
    console.error("piece upload failed", e);
    return NextResponse.json({ error: "Couldn't save to GitHub. Check the GITHUB_TOKEN setting in Vercel." }, { status: 502 });
  }
}
