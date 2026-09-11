"use client";

import Image from "next/image";
import { useTheme } from "@/components/new/theme";

export function FooterLogo() {
  const { theme } = useTheme();
  return (
    <Image
      src={theme === "dark" ? "/logo-dark.png" : "/logo-light.png"}
      alt="Graphikardia logotype"
      width={640}
      height={640}
      priority
      className="h-auto w-44 md:w-48"
    />
  );
}