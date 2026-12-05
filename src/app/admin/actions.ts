"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { allow, checkTotp, createSession, endSession, getAdmin, getDb, hashIp, READONLY, setPassword, verifyPassword, type Site } from "@/lib/store";
import * as data from "@/lib/admin-data";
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
  if (!ok) {
    await new Promise((r) => setTimeout(r, 900)); // slows down guessing, even across server copies
    return { error: "Those details don't match." };
  }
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
  await data.messageOp(String(f.get("id") || ""), String(f.get("op") || ""), Number(f.get("v")));
  revalidatePath("/admin");
}

export async function videoAction(f: FormData) {
  await requireAdmin();
  await data.videoOp(site(f.get("site")), id(f), String(f.get("op") || ""), {
    title: String(f.get("title") || "").slice(0, 120),
    tag: String(f.get("tag") || "").slice(0, 60),
    v: Number(f.get("v")),
  });
  revalidatePath("/admin");
}

export async function saveContentAction(_: unknown, f: FormData) {
  await requireAdmin();
  const s = site(f.get("site"));
  try {
    const json = JSON.parse(String(f.get("json") || ""));
    if (!json || typeof json !== "object" || Array.isArray(json)) throw new Error();
    await data.saveContentJson(s, json);
    return { ok: true, at: Date.now() };
  } catch (e) {
    console.error("save content failed", e);
    return { ok: false, at: Date.now() };
  }
}

export async function resetContentAction(f: FormData) {
  await requireAdmin();
  if (data.MODE === "github") return; // on GitHub, earlier versions stay in the repo history instead
  getDb().prepare("DELETE FROM content WHERE site = ?").run(site(f.get("site")));
  revalidatePath("/admin");
}

export async function removeMedia(f: FormData) {
  await requireAdmin();
  await data.removeMedia(site(f.get("site")), String(f.get("key") || ""));
  revalidatePath("/admin");
}

export async function removeResume() {
  await requireAdmin();
  await data.clearResume();
  revalidatePath("/admin");
}

export async function changePassword(_: unknown, f: FormData) {
  await requireAdmin();
  const a = getAdmin()!;
  const cur = String(f.get("current") || "");
  const next = String(f.get("next") || "");
  const code = String(f.get("code") || "").replace(/\s/g, "");
  if (READONLY) return { msg: "On Vercel the password is a Vercel setting: run npm run admin:vercel and update ADMIN_PASSWORD_HASH." };
  if (next.length < 12) return { msg: "Use at least 12 characters." };
  if (!verifyPassword(cur, a.pass_hash) || !checkTotp(code)) return { msg: "Current password or code is wrong." };
  setPassword(next); // also signs out every session
  redirect("/admin/login");
}

export async function signOutEverywhere() {
  await requireAdmin();
  if (READONLY) redirect("/admin?tab=security&note=secret");
  getDb().prepare("DELETE FROM sessions").run();
  redirect("/admin/login");
}
