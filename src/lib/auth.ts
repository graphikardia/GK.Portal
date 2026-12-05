import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sessionValid } from "./store";

export const COOKIE = "gka_session";
export const cookieOpts = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.COOKIE_SECURE ? process.env.COOKIE_SECURE === "true" : process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge,
});

export async function isAdmin() {
  return sessionValid((await cookies()).get(COOKIE)?.value);
}

/** Call at the top of every admin page, action and API route. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
