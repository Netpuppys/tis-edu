"use client";

import { useEffect, useImperativeHandle, useRef } from "react";

const REVEAL =
  "translate-y-4.5 opacity-0 transition-[opacity,translate,rotate] duration-500 data-in:translate-y-0 data-in:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100";

/* Fades its element in the first time it is scrolled into view */
export default function Reveal({
  as: Component = "div",
  className = "",
  ref,
  ...props
}) {
  const element = useRef(null);
  useImperativeHandle(ref, () => element.current);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        element.current.dataset.in = "";
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Component {...props} ref={element} className={`${REVEAL} ${className}`} />
  );
}
