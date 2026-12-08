"use client";

import { createContext, useContext, useEffect, useState } from "react";

// Query string the visitor landed with ("?utm_source=..."), or "".
// Internal links append it so campaign attribution survives navigation.
export const UtmContext = createContext({ utmParams: "" });

export function UtmProvider({ children }) {
  const [utmParams, setUtmParams] = useState("");

  useEffect(() => {
    const query = window.location.search.slice(1);
    if (query) setUtmParams(`?${query}`);
  }, []);

  return <UtmContext.Provider value={{ utmParams }}>{children}</UtmContext.Provider>;
}

export const useUtmParams = () => useContext(UtmContext).utmParams;
