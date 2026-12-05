"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  allow, checkTotp, clearFile, createSession, deleteMessage, deleteVideo, endSession, getAdmin, getDb, hashIp,
  moveVideo, saveContent, setPassword, updateMessage, updateVideo, verifyPassword, type Site,
} from "@/lib/store";
import { COOKIE, cookieOpts, requireAdmin } from "@/lib/auth";
import { clientIp } from "@/lib/http";

const site = (v: FormDataEntryValue | null): Site => (v === "gk" ? "gk" : "graphikardia");
const id = (f: FormData) => Number(f.get("id"));

export async function login(_: unknown, f: FormData) {
  const ip = hashIp(await clientIp());
  // 5 attempts per 15 minutes per network, 20 per hour overall: brute force is not practical.
  if (!allow(`login:${ip}`, 5, 15 * 60e3) || !allow("login:all", 20, 60 * 60e3)) {
    return { error: "Too many attempts. Wait 15 minutes and try again." };
  }
  const a = getAdmin();
  const email = String(f.get("email") || "").trim().toLowerCase();
  const pw = String(f.get("password") || "");
  const code = String(f.get("code") || "").replace(/\s/g, "");
  const ok = !!a && email === a.email.toLowerCase() && verifyPassword(pw, a.pass_hash) && checkTotp(code);
  if (!ok) return { error: "Those details don't match." };
  const s = createSession(ip);
  (await cookies()).set(COOKIE, s.token, cookieOpts(s.maxAge));
  redirect("/admin");
}

export async function logout() {
  const jar = await cookies();
  endSession(jar.get(COOKIE)?.value);
  jar.delete(COOKIE);
  redirect("/admin/login");
}

export async function messageAction(f: FormData) {
  await requireAdmin();
  const op = f.get("op");
  if (op === "delete") deleteMessage(id(f));
  if (op === "read") updateMessage(id(f), { read: 1 });
  if (op === "unread") updateMessage(id(f), { read: 0 });
  if (op === "star") updateMessage(id(f), { starred: Number(f.get("v")) });
  revalidatePath("/admin");
}

export async function videoAction(f: FormData) {
  await requireAdmin();
  const op = f.get("op");
  if (op === "save") updateVideo(id(f), { title: String(f.get("title") || "").slice(0, 120), tag: String(f.get("tag") || "").slice(0, 60) });
  if (op === "toggle") updateVideo(id(f), { visible: Number(f.get("v")) });
  if (op === "up") moveVideo(id(f), -1);
  if (op === "down") moveVideo(id(f), 1);
  if (op === "delete") deleteVideo(id(f));
  revalidatePath("/admin");
}

export async function saveContentAction(_: unknown, f: FormData) {
  await requireAdmin();
  const s = site(f.get("site"));
  try {
    const json = JSON.parse(String(f.get("json") || ""));
    if (!json || typeof json !== "object" || Array.isArray(json)) throw new Error();
    saveContent(s, json);
    return { ok: true, at: Date.now() };
  } catch {
    return { ok: false, at: Date.now() };
  }
}

export async function resetContentAction(f: FormData) {
  await requireAdmin();
  getDb().prepare("DELETE FROM content WHERE site = ?").run(site(f.get("site")));
  revalidatePath("/admin");
}

export async function removeMedia(f: FormData) {
  await requireAdmin();
  const key = String(f.get("key") || "");
  if (key.startsWith("media:")) clearFile(key);
  revalidatePath("/admin");
}

export async function removeResume() {
  await requireAdmin();
  clearFile("resume");
  revalidatePath("/admin");
}

export async function changePassword(_: unknown, f: FormData) {
  await requireAdmin();
  const a = getAdmin()!;
  const cur = String(f.get("current") || "");
  const next = String(f.get("next") || "");
  const code = String(f.get("code") || "").replace(/\s/g, "");
  if (next.length < 12) return { msg: "Use at least 12 characters." };
  if (!verifyPassword(cur, a.pass_hash) || !checkTotp(code)) return { msg: "Current password or code is wrong." };
  setPassword(next); // also signs out every session
  redirect("/admin/login");
}

export async function signOutEverywhere() {
  await requireAdmin();
  getDb().prepare("DELETE FROM sessions").run();
  redirect("/admin/login");
}
