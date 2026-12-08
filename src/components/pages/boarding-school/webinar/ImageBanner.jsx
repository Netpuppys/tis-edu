"use client";

import { useWebinar } from "./WebinarContext";

export default function ImageBanner() {
  const { imageBanner } = useWebinar();
  if (!imageBanner) return null;
  return (
    <>
      <img src={imageBanner.mobile} alt="banner mobile" className="w-full h-auto block md:hidden" />
      <img src={imageBanner.desktop} alt="banner desktop" className="w-full h-auto hidden md:block" />
    </>
  );
}
