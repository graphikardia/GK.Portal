import { NextResponse, type NextRequest } from "next/server";

/** Tells the root layout which language the Kannada and Hindi pages are in. */
export function proxy(req: NextRequest) {
  const headers = new Headers(req.headers);
  headers.set("x-lang", req.nextUrl.pathname === "/kn" ? "kn-IN" : "hi-IN");
  return NextResponse.next({ request: { headers } });
}
export const config = { matcher: ["/kn", "/hi"] };
