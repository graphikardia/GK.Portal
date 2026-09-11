"use client";

import dynamic from "next/dynamic";

const SceneHero3D = dynamic(() => import("@/components/new/SceneHero3D"), {
  ssr: false,
  loading: () => null,
});

export function SceneHero3DLoader() {
  return <SceneHero3D />;
}