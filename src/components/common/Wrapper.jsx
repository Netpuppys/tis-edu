"use client";

import React from "react";

const baseClass = "";

export const wrapperConfig = {
  base: "",
  borderPill: `inline-flex items-center gap-2.5 rounded-full px-7 py-2.5
     font-bold text-[8px] md:text-xs uppercase tracking-[0.16em] text-white bg-white/14 
     backdrop-blur-sm border border-white/25 hover:bg-white/20 transition-all ease-in`,
  borderPillOrange: `inline-flex items-center gap-2.5 rounded-full px-7 py-2.5
     font-bold text-xs uppercase tracking-[0.16em] text-white bg-primary hover:bg-primary/90 transition-all ease-in`,
  borderPillLightOrange: `inline-flex items-center 
       gap-2.5 rounded-full px-3 py-1 font-extrabold
     font-bold text-[10px] text-primary uppercase bg-primary/10
      hover:bg-primary/20 transition-all ease-in`,
  ambientGlow: `
     before:content-[''] before:pointer-events-none before:absolute before:-top-40 before:-right-20 before:w-105 before:h-105 before:rounded-full before:bg-primary/10 before:blur-3xl
     after:content-[''] after:pointer-events-none after:absolute after:-bottom-32 after:-left-32 after:w-96 after:h-96 after:rounded-full after:bg-blue-500/15 after:blur-3xl
     bg-[radial-gradient(#00000003_1px,transparent_1px)] bg-size-[24px_24px]`,
  gradientOrangeNavy: `bg-linear-120 from-50% from-navy-deep via-50% via-navy-deep to-primary`,
  gradientWhiteNavy: `bg-linear-120 from-50% from-white1 via-50% via-white1 to-light_orange`,
  gradientNavyPrimary: `bg-linear-135 from-navy-deep from-10% via-navy via-60% to-primary/20`,
  cornerGlowOrangeNavy: `bg-white isolate`,
  cornerGlowOrangeBlue: `bg-linear-135 from-primary/70 from-0% via-navy via-55% to-navy isolate`,
};

const Wrapper = ({
  children,
  className = "",
  variant = "base",
  useImg = "",
  overlay = false,
  overlayClass = "",
  ...props
}) => {
  const styles = wrapperConfig[variant];

  return (
    <div
      {...props}
      className={`relative ${baseClass} ${styles} ${className}`}
      style={
        useImg
          ? {
              backgroundImage: `url(${useImg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }
          : undefined
      }
    >
      {variant === "cornerGlowOrangeNavy" && (
        <div className="absolute inset-0 -z-10 overflow-hidden rounded-inherit pointer-events-none">
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/15 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-navy/15 blur-3xl" />
        </div>
      )}

      {overlay && (
        <div
          className={`absolute inset-0 bg-black/60 ${overlayClass} pointer-events-none rounded-inherit`}
        />
      )}

      {children}
    </div>
  );
};

export default Wrapper;
