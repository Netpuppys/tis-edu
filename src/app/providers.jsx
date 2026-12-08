"use client";

import { MobileProvider } from "@/context/MobileContext";
import { UtmProvider } from "@/context/UtmContext";

export default function ProvidersWrapper({ children }) {
  return (
    <MobileProvider>
      <UtmProvider>{children}</UtmProvider>
    </MobileProvider>
  );
}
