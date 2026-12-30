"use client";

import { useEffect, useState } from "react";
import LoadingScreenLanding from "@/components/pages/boarding-school/LoadingScreenLanding";
import WebinarLayout from "./WebinarLayout";
import { WebinarProvider } from "./WebinarContext";

/** Webinar landing page body. `slug` selects the content in src/lib/data/webinars.js. */
export default function WebinarPage({ slug }) {
  const [isLoading, setIsLoading] = useState(true);

  // Branded intro screen for one second.
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <WebinarProvider slug={slug}>
      <div>{isLoading ? <LoadingScreenLanding /> : <WebinarLayout />}</div>
    </WebinarProvider>
  );
}
