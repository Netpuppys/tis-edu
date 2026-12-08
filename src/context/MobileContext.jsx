"use client";

import { createContext, useContext, useEffect, useState } from "react";

const MobileContext = createContext(null);
const MOBILE_QUERY = "(max-width: 767px)"; // below Tailwind's `md`

/**
 * `isMobile` is false during SSR and the first render, then follows the
 * viewport. Prefer Tailwind's `md:` classes for pure layout differences —
 * they work without JavaScript and are visible to crawlers.
 */
export function MobileProvider({ children }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return <MobileContext.Provider value={{ isMobile }}>{children}</MobileContext.Provider>;
}

export function useMobile() {
  const context = useContext(MobileContext);
  if (!context) throw new Error("useMobile must be used within a MobileProvider");
  return context;
}
