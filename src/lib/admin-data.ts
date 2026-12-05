import "server-only";
import { randomBytes } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import * as db from "./store";
import { GITHUB_MODE, type Bundle, type Site } from "./store";
import { commit, inboxDelete, inboxList, inboxUpdate, rawUrl, readJson, REPOS, type Change } from "./github";

/* Everything the admin reads and writes goes through here.
 *  - Own server: the shared SQLite database and upload folder.
 *  - Vercel (GITHUB_MODE): each save is a commit to the site's GitHub repo (content/site.json and public/uploads/),
 *    and Vercel publishes it in a minute or two. Enquiries live in a private inbox repo. */

export const MODE = GITHUB_MODE ? "github" : "server";
/** On Vercel uploads go up in 3 MB pieces; GitHub warns about files over 50 MB, so videos stay under 40 MB there. */
export const MAX_UPLOAD_MB = GITHUB_MODE ? 40 : 300;
export const PIECE_BYTES = 3 * 1024 * 1024;

export type AdminVideo = { id: number; title: string; tag: string; src: string; poster: string; visible: number };
export type AdminFile = { key: string; path: string; name: string; size: number; updated_at: number };
export type AdminMessage = { id: string; site: Site; name: string; email: string; org: string; topic: string; message: string; page: string; created_at: number; read: number; starred: number };

/* ───────── GitHub state (content/site.json in each repo) ───────── */

async function loadState(site: Site): Promise<Bundle> {
  const r = await readJson<Bundle>(REPOS[site], "content/site.json");
  return r?.data ?? { site, content: null, videos: [], files: {} };
}
async function saveState(site: Site, state: Bundle, message: string, extra: Change[] = []) {
  await commit(REPOS[site], [...extra, { path: "content/site.json", content: JSON.stringify(state, null, 2) + "\n" }], message);
}
const uploadName = (ext: string) => `${Date.now().toString(36)}-${randomBytes(5).toString("hex")}.${ext}`;
/** Only files the admin uploaded (public/uploads/…) are ever deleted from a repo. */
const repoPathFor = (p: string) => (p.startsWith("/uploads/") && !p.includes("..") ? `public${p}` : null);

/** Where the admin can preview a file: straight from GitHub until the site has rebuilt. */
export function previewUrl(site: Site, p: string) {
  return GITHUB_MODE && p.startsWith("/uploads/") ? rawUrl(REPOS[site], p) : p;
}

/* ───────── text & info ───────── */

export async function getContentRaw(site: Site): Promise<Record<string, unknown> | null> {
  if (!GITHUB_MODE) return db.getRawContent(site);
  return (await loadState(site)).content;
}
export async function saveContentJson(site: Site, json: Record<string, unknown>) {
  if (!GITHUB_MODE) return db.saveContent(site, json);
  const s = await loadState(site);
  s.content = json;
  await saveState(site, s, "Update text & info");
}

/* ───────── videos ───────── */

export async function listVideos(site: Site): Promise<AdminVideo[]> {
  if (!GITHUB_MODE) return db.listVideos(site, true);
  return (await loadState(site)).videos;
}

export async function addVideo(site: Site, v: { title: string; tag: string }, video: { buf: Buffer; ext: string }, poster?: { buf: Buffer; ext: string }) {
  if (!GITHUB_MODE) throw new Error("server uploads use the upload route");
  const s = await loadState(site);
  const vName = uploadName(video.ext);
  const changes: Change[] = [{ path: `public/uploads/${vName}`, content: video.buf }];
  let posterPath = "";
  if (poster) {
    const pName = uploadName(poster.ext);
    changes.push({ path: `public/uploads/${pName}`, content: poster.buf });
    posterPath = `/uploads/${pName}`;
  }
  const id = Math.max(0, ...s.videos.map((x) => x.id)) + 1;
  s.videos.push({ id, title: v.title, tag: v.tag, src: `/uploads/${vName}`, poster: posterPath, visible: 1 });
  await saveState(site, s, `Add video: ${v.title}`, changes);
}

export async function videoOp(site: Site, id: number, op: string, f: { title?: string; tag?: string; v?: number }) {
  if (!GITHUB_MODE) {
    if (op === "save") db.updateVideo(id, { title: f.title, tag: f.tag });
    if (op === "toggle") db.updateVideo(id, { visible: f.v });
    if (op === "up") db.moveVideo(id, -1);
    if (op === "down") db.moveVideo(id, 1);
    if (op === "delete") db.deleteVideo(id);
    return;
  }
  const s = await loadState(site);
  const i = s.videos.findIndex((x) => x.id === id);
  if (i < 0) return;
  const v = s.videos[i];
  const extra: Change[] = [];
  let msg = `Update video: ${v.title}`;
  if (op === "save") Object.assign(v, { title: f.title ?? v.title, tag: f.tag ?? v.tag });
  if (op === "toggle") v.visible = f.v ? 1 : 0;
  if ((op === "up" && i > 0) || (op === "down" && i < s.videos.length - 1)) {
    const j = op === "up" ? i - 1 : i + 1;
    [s.videos[i], s.videos[j]] = [s.videos[j], s.videos[i]];
    msg = `Reorder videos`;
  }
  if (op === "delete") {
    s.videos.splice(i, 1);
    for (const p of [v.src, v.poster]) {
      const rp = repoPathFor(p);
      if (rp) extra.push({ path: rp, delete: true });
    }
    msg = `Remove video: ${v.title}`;
  }
  await saveState(site, s, msg, extra);
}

/* ───────── files: résumé (GK site) and media library ───────── */

export async function getResume(): Promise<AdminFile | null> {
  if (!GITHUB_MODE) return db.getFile("resume") ?? null;
  const f = (await loadState("gk")).files.resume;
  return f ? { key: "resume", ...f } : null;
}
export async function setResume(buf: Buffer, name: string) {
  if (!GITHUB_MODE) throw new Error("server uploads use the upload route");
  const s = await loadState("gk");
  const fileName = `resume-${Date.now().toString(36)}.pdf`;
  const extra: Change[] = [{ path: `public/uploads/${fileName}`, content: buf }];
  const old = s.files.resume && repoPathFor(s.files.resume.path);
  if (old) extra.push({ path: old, delete: true });
  s.files.resume = { path: `/uploads/${fileName}`, name, size: buf.length, updated_at: Date.now() };
  await saveState("gk", s, "Replace résumé", extra);
}
export async function clearResume() {
  if (!GITHUB_MODE) return db.clearFile("resume");
  const s = await loadState("gk");
  const old = s.files.resume && repoPathFor(s.files.resume.path);
  delete s.files.resume;
  await saveState("gk", s, "Remove résumé", old ? [{ path: old, delete: true }] : []);
}

export async function listMedia(site: Site): Promise<AdminFile[]> {
  if (!GITHUB_MODE) return db.listMedia();
  const files = (await loadState(site)).files;
  return Object.entries(files)
    .filter(([k]) => k.startsWith("media:"))
    .map(([key, f]) => ({ key, ...f }))
    .sort((a, b) => b.updated_at - a.updated_at);
}
export async function addMedia(site: Site, buf: Buffer, ext: string, name: string) {
  if (!GITHUB_MODE) throw new Error("server uploads use the upload route");
  const s = await loadState(site);
  const fileName = uploadName(ext);
  s.files[`media:${fileName}`] = { path: `/uploads/${fileName}`, name, size: buf.length, updated_at: Date.now() };
  await saveState(site, s, `Add media: ${name}`, [{ path: `public/uploads/${fileName}`, content: buf }]);
  return `/uploads/${fileName}`;
}
export async function removeMedia(site: Site, key: string) {
  if (!key.startsWith("media:")) return;
  if (!GITHUB_MODE) return db.clearFile(key);
  const s = await loadState(site);
  const f = s.files[key];
  if (!f) return;
  delete s.files[key];
  const rp = repoPathFor(f.path);
  await saveState(site, s, `Remove media: ${f.name}`, rp ? [{ path: rp, delete: true }] : []);
}

/* ───────── inbox ───────── */

export async function listMessages(): Promise<(AdminMessage & { sha?: string })[]> {
  if (!GITHUB_MODE) return db.listMessages().map((m) => ({ ...m, id: String(m.id) }));
  return inboxList();
}
export async function messageOp(id: string, op: string, v: number) {
  if (!GITHUB_MODE) {
    const n = Number(id);
    if (op === "delete") db.deleteMessage(n);
    if (op === "read") db.updateMessage(n, { read: 1 });
    if (op === "unread") db.updateMessage(n, { read: 0 });
    if (op === "star") db.updateMessage(n, { starred: v });
    return;
  }
  if (op === "delete") return inboxDelete(id);
  if (op === "read") return inboxUpdate(id, "", { read: 1 });
  if (op === "unread") return inboxUpdate(id, "", { read: 0 });
  if (op === "star") return inboxUpdate(id, "", { starred: v });
}

/* Server-mode local upload helper (unchanged behaviour on your own server). */
export async function saveLocal(dir: string, ext: string, buf: Buffer) {
  const name = uploadName(ext);
  await fs.mkdir(path.join(db.UPLOAD_DIR, dir), { recursive: true });
  await fs.writeFile(path.join(db.UPLOAD_DIR, dir, name), buf, { mode: 0o640 });
  return { media: `/media/${dir}/${name}`, abs: path.join(db.UPLOAD_DIR, dir, name), name };
}
