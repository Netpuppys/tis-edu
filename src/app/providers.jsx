"use client";

import { UtmProvider } from "@/context/UtmContext";

export default function ProvidersWrapper({ children }) {
  return <UtmProvider>{children}</UtmProvider>;
}
