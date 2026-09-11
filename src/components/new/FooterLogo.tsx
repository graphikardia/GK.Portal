"use client";

import Image from "next/image";
import { useTheme } from "@/components/new/theme";

export function FooterLogo() {
  const { theme } = useTheme();
  return (
    <Image
      src={theme === "dark" ? "/logo-light.png" : "/logo-dark.png"}
      alt="Graphikardia logotype"
      width={640}
      height={640}
      priority
      className="h-auto w-24 md:w-28"
    />
  );
}