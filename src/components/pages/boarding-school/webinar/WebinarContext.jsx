"use client";

import { createContext, useContext } from "react";
import { WEBINARS } from "@/lib/data/webinars";

const WebinarContext = createContext(null);

export function WebinarProvider({ slug, children }) {
  return <WebinarContext.Provider value={WEBINARS[slug]}>{children}</WebinarContext.Provider>;
}

/** Config of the webinar being rendered (see src/lib/data/webinars.js). */
export const useWebinar = () => useContext(WebinarContext);

/**
 * Wrapper for every "Register" CTA: opens the external registration page when
 * the webinar has one, otherwise scrolls back up to the registration form.
 */
export function RegisterLink({ className, children }) {
  const { registerUrl } = useWebinar();
  const linkProps = registerUrl
    ? { href: registerUrl }
    : { onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }) };
  return (
    <a {...linkProps} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
