"use client";

import { createContext, useContext } from "react";
import type { GraphikardiaContent } from "@/data/content";

export type ReelItem = { id: number; src: string; poster: string; title: string; tag: string };
type Data = { content: GraphikardiaContent; reels: ReelItem[] };

const Ctx = createContext<Data | null>(null);

export function SiteData({ value, children }: { value: Data; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSite() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSite outside SiteData");
  return v;
}
