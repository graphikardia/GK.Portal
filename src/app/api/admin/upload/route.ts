import { NextResponse } from "next/server";
import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { isAdmin } from "@/lib/auth";
import { sameOrigin } from "@/lib/http";
import { addVideo, GITHUB_MODE, setFile, UPLOAD_DIR, type Site } from "@/lib/store";
import * as data from "@/lib/admin-data";
import { getPiece, REPOS } from "@/lib/github";

export const runtime = "nodejs";
export const maxDuration = 120; // joining and saving a 40 MB video to GitHub takes a while
const run = promisify(execFile);
const MB = 1024 * 1024;

/** Identify files by their first bytes, never by the name or the browser's claim. */
function sniff(b: Buffer): "mp4" | "webm" | "pdf" | "jpg" | "png" | "webp" | null {
  if (b.subarray(4, 8).toString("latin1") === "ftyp") return "mp4";
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return "webm";
  if (b.subarray(0, 5).toString("latin1") === "%PDF-") return "pdf";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WEBP") return "webp";
  return null;
}

async function save(dir: string, ext: string, buf: Buffer) {
  const name = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${ext}`;
  await fs.mkdir(path.join(UPLOAD_DIR, dir), { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, dir, name), buf, { mode: 0o640 });
  return { media: `/media/${dir}/${name}`, abs: path.join(UPLOAD_DIR, dir, name), name };
}

async function hasFfmpeg() {
  try {
    await run("ffmpeg", ["-version"]);
    return true;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (!(await sameOrigin())) return NextResponse.json({ error: "Bad origin" }, { status: 403 });
  const f = await req.formData();
  const kind = String(f.get("kind"));
  if (GITHUB_MODE) return githubUpload(kind, f);
  const file = f.get("file");
  if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "Choose a file" }, { status: 400 });

  if (kind === "resume") {
    if (file.size > 15 * MB) return NextResponse.json({ error: "PDF must be under 15 MB" }, { status: 413 });
    const buf = Buffer.from(await file.arrayBuffer());
    if (sniff(buf) !== "pdf") return NextResponse.json({ error: "That isn't a PDF" }, { status: 415 });
    const out = await save("docs", "pdf", buf);
    setFile("resume", out.media, file.name.replace(/[^\w.\- ]/g, "").slice(0, 100) || "resume.pdf", file.size);
    return NextResponse.json({ ok: true });
  }

  if (kind === "media") {
    const buf = Buffer.from(await file.arrayBuffer());
    const type = sniff(buf);
    if (!type || type === "pdf") return NextResponse.json({ error: "Upload a JPG, PNG, WebP, MP4 or WebM file" }, { status: 415 });
    const isImg = ["jpg", "png", "webp"].includes(type);
    if (file.size > (isImg ? 12 : 300) * MB) return NextResponse.json({ error: isImg ? "Images must be under 12 MB" : "Videos must be under 300 MB" }, { status: 413 });
    const out = await save("library", type, buf);
    setFile(`media:${out.name}`, out.media, file.name.replace(/[^\w.\- ]/g, "").slice(0, 100) || out.name, file.size);
    return NextResponse.json({ ok: true, url: out.media });
  }

  if (kind === "video") {
    const site: Site = f.get("site") === "gk" ? "gk" : "graphikardia";
    const title = String(f.get("title") || "").trim().slice(0, 120);
    const tag = String(f.get("tag") || "").trim().slice(0, 60);
    if (!title) return NextResponse.json({ error: "Add a title" }, { status: 400 });
    if (file.size > 300 * MB) return NextResponse.json({ error: "Video must be under 300 MB" }, { status: 413 });
    const buf = Buffer.from(await file.arrayBuffer());
    const type = sniff(buf);
    if (type !== "mp4" && type !== "webm") return NextResponse.json({ error: "Upload an MP4, MOV or WebM video" }, { status: 415 });
    const original = await save("videos/original", type, buf);
    let src = original.media;
    let poster = "";

    const posterFile = f.get("poster");
    if (posterFile instanceof File && posterFile.size > 0) {
      const pb = Buffer.from(await posterFile.arrayBuffer());
      const pt = sniff(pb);
      if (posterFile.size > 8 * MB || !pt || !["jpg", "png", "webp"].includes(pt)) return NextResponse.json({ error: "Cover must be a JPG, PNG or WebP under 8 MB" }, { status: 415 });
      poster = (await save("videos", pt, pb)).media;
    }
    // With ffmpeg on the server, make a light 6-second silent loop for the page and a cover frame.
    if (await hasFfmpeg()) {
      const base = path.join(UPLOAD_DIR, "videos", path.parse(original.name).name);
      try {
        await run("ffmpeg", ["-v", "error", "-y", "-ss", "2", "-t", "6", "-i", original.abs, "-an", "-vf", "scale=360:640:force_original_aspect_ratio=increase,crop=360:640,fps=30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "28", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${base}.mp4`], { timeout: 180e3 });
        src = `/media/videos/${path.basename(base)}.mp4`;
        if (!poster) {
          await run("ffmpeg", ["-v", "error", "-y", "-ss", "3", "-i", original.abs, "-frames:v", "1", "-vf", "scale=360:640:force_original_aspect_ratio=increase,crop=360:640", "-q:v", "4", `${base}.jpg`], { timeout: 60e3 });
          poster = `/media/videos/${path.basename(base)}.jpg`;
        }
      } catch (e) {
        console.error("ffmpeg failed, using original", e);
      }
    }
    addVideo({ site, title, tag, src, poster, original: original.media });
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Unknown upload" }, { status: 400 });
}

/** On Vercel: validate, then commit the file to the site's GitHub repo. */
async function githubUpload(kind: string, f: FormData) {
  const site: Site = f.get("site") === "gk" ? "gk" : "graphikardia";
  // Files arrive as a list of pieces already stored on GitHub (see ./piece); join them back together here.
  const join = async (field: string): Promise<{ buf: Buffer; name: string } | null> => {
    let shas: unknown;
    try { shas = JSON.parse(String(f.get(`${field}Pieces`) || "[]")); } catch { return null; }
    const maxPieces = Math.ceil((data.MAX_UPLOAD_MB * MB) / data.PIECE_BYTES);
    if (!Array.isArray(shas) || shas.length === 0 || shas.length > maxPieces || !shas.every((s) => typeof s === "string")) return null;
    const parts: Buffer[] = [];
    for (const s of shas as string[]) parts.push(await getPiece(REPOS[site], s));
    return { buf: Buffer.concat(parts), name: String(f.get(`${field}Name`) || "") };
  };
  try {
  const main = await join("file");
  if (!main) return NextResponse.json({ error: "Choose a file" }, { status: 400 });
  const buf = main.buf;
  if (buf.length > data.MAX_UPLOAD_MB * MB) return NextResponse.json({ error: `Files must be under ${data.MAX_UPLOAD_MB} MB here` }, { status: 413 });
  const type = sniff(buf);
  const cleanName = main.name.replace(/[^\w.\- ]/g, "").slice(0, 100);
  const isImg = !!type && ["jpg", "png", "webp"].includes(type);
    if (kind === "resume") {
      if (type !== "pdf") return NextResponse.json({ error: "That isn't a PDF" }, { status: 415 });
      if (buf.length > 15 * MB) return NextResponse.json({ error: "PDF must be under 15 MB" }, { status: 413 });
      await data.setResume(buf, cleanName || "resume.pdf");
      return NextResponse.json({ ok: true });
    }
    if (kind === "media") {
      if (!type || type === "pdf") return NextResponse.json({ error: "Upload a JPG, PNG, WebP, MP4 or WebM file" }, { status: 415 });
      if (isImg && buf.length > 12 * MB) return NextResponse.json({ error: "Images must be under 12 MB" }, { status: 413 });
      const url = await data.addMedia(site, buf, type, cleanName || type);
      return NextResponse.json({ ok: true, url });
    }
    if (kind === "video") {
      const title = String(f.get("title") || "").trim().slice(0, 120);
      const tag = String(f.get("tag") || "").trim().slice(0, 60);
      if (!title) return NextResponse.json({ error: "Add a title" }, { status: 400 });
      if (type !== "mp4" && type !== "webm") return NextResponse.json({ error: "Upload an MP4 or WebM video" }, { status: 415 });
      let poster: { buf: Buffer; ext: string } | undefined;
      const pf = f.get("posterPieces") ? await join("poster") : null;
      if (pf) {
        const pt = sniff(pf.buf);
        if (!pt || !["jpg", "png", "webp"].includes(pt) || pf.buf.length > 8 * MB) return NextResponse.json({ error: "Cover must be a JPG, PNG or WebP under 8 MB" }, { status: 415 });
        poster = { buf: pf.buf, ext: pt };
      }
      await data.addVideo(site, { title, tag }, { buf, ext: type }, poster);
      return NextResponse.json({ ok: true });
    }
  } catch (e) {
    console.error("github upload failed", e);
    return NextResponse.json({ error: "Couldn't save to GitHub. Check the GITHUB_TOKEN setting in Vercel." }, { status: 502 });
  }
  return NextResponse.json({ error: "Unknown upload" }, { status: 400 });
}
