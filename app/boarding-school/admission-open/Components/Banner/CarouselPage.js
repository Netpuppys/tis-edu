"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

import schoolLogo from "../../../../../public/logos/schoolLogo.png";
import phoneCallGif from "../../../../../public/phone_ringing.gif";
import ranked from "../../../../../public/LandingPage/ranking2.png";
import FormEnquire from "@/components/globalComponents/Form-Popup/formPopup";

// Pre-compressed WebP banners (desktop 1380px, mobile 433px).
// Served via <picture> so the browser picks the right one before JS loads.
const BANNER_ALTS = [
  "Boarding School",
  "Boarding Schools in Dehradun",
  "CBSE Boarding School in Dehradun",
  "Top 10 Boarding Schools in Dehradun",
  "Top 10 Boarding Schools in Uttarakhand",
];
const BANNERS = ["5", "4", "3", "2", "6"].map((n, i) => ({
  desktop: `/LandingPage/admission/${n}.webp`,
  mobile: `/LandingPage/admission/${n}md.webp`,
  alt: BANNER_ALTS[i],
}));

function CarouselPage() {
  const banners = BANNERS;

  const [current, setCurrent] = useState(0);
  // Only mount slides once they're about to be shown, so the first paint
  // downloads a single banner instead of all five.
  const [loaded, setLoaded] = useState(() => new Set([0]));
  const startX = useRef(null);

  const [utmSource, setUtmSource] = useState(null);
  useEffect(() => {
    setUtmSource(new URLSearchParams(window.location.search).get("utm_source"));
  }, []);

  useEffect(() => {
    // Mount the current slide and preload the next one.
    setLoaded((prev) => {
      const next = (current + 1) % banners.length;
      if (prev.has(current) && prev.has(next)) return prev;
      return new Set([...prev, current, next]);
    });
  }, [current, banners.length]);

  /* ---------- AUTO SLIDE ---------- */
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  /* ---------- CONTROLS ---------- */
  const goPrev = () => {
    setCurrent((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  /* ---------- SWIPE ---------- */
  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (!startX.current) return;
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) goNext();
    if (diff < -50) goPrev();
    startX.current = null;
  };

  return (
    <div
      className="w-full min-h-screen flex flex-col items-end relative
      bg-transparent md:bg-[#b90124] overflow-hidden
      pt-[75px] md:pt-[98px]"
    >
      {/* HEADER */}
      <div className="fixed top-0 left-0 z-40 px-6 md:px-8 flex items-center justify-between w-full bg-[#b90124] h-14">
        <div className="relative top-10 z-50">
          <Image src={schoolLogo} className="w-28 md:w-30" alt="Tulas School Dehradun" />
        </div>

        <a
          href={`tel:+91-${utmSource === "MetaADS" ? "8069204014" : "8069204029"}`}
          className="relative top-6 w-16 md:w-20 bg-[#60BAB1]
                     p-4 md:p-5 rounded-full z-50 shadow-lg"
        >
          <Image src={phoneCallGif} alt="Call Now" />
        </a>
      </div>

      {/* HEADING */}
      <h1
        className="absolute z-20 pointer-events-none text-white font-[Mirador800]
        leading-tight drop-shadow-lg bg-black/40 rounded-xl
        bottom-[70%] left-[4%] w-[92%] px-5 py-4 text-center text-[clamp(22px,6.5vw,34px)]
        md:top-auto md:bottom-[15vh] md:left-[6vw] md:w-[45%] md:px-8 md:py-6 md:text-left
        md:text-[clamp(32px,3.5vw,60px)]"
      >
        A Co-ed Boarding School Built For Academics, Sports &amp; Life.
      </h1>

      {/* FORM */}
      <div
        className="z-30
        mt-[42vh] sm:mt-[46vh] md:mt-0
        mb-10 sm:mb-12 md:mb-0
        w-[92%] md:w-full max-w-[440px]
        mx-auto relative md:mr-[10vw]"
      >
        <Image src={ranked} alt="Top Boarding School in Dehradun" className="w-[40%] mx-auto -mb-14" />
        <div className="bg-white md:bg-white/70 pt-14 mb-4 shadow-2xl rounded-2xl ring-1 ring-black/5">
          <FormEnquire heading="Admissions Open 2027-2028" formPopup={false} />
        </div>
      </div>

      {/* BACKGROUND SLIDER */}
      <div
        className="absolute top-0 left-0 w-full
                   h-[72vh] md:h-full
                   z-0"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {banners.map((img, index) =>
          loaded.has(index) ? (
            <picture key={index}>
              <source media="(max-width: 767px)" srcSet={img.mobile} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.desktop}
                alt={img.alt}
                decoding="async"
                fetchPriority={index === 0 ? "high" : "low"}
                loading={index === 0 ? "eager" : "lazy"}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                  index === current ? "opacity-100" : "opacity-0"
                }`}
              />
            </picture>
          ) : null
        )}

        {/* LEFT ARROW */}
        <button
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2
                     z-40
                     w-10 h-10 md:w-12 md:h-12
                     rounded-full bg-black/40 hover:bg-black/60
                     text-white text-2xl flex items-center justify-center"
        >
          ‹
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2
                     z-40
                     w-10 h-10 md:w-12 md:h-12
                     rounded-full bg-black/40 hover:bg-black/60
                     text-white text-2xl flex items-center justify-center"
        >
          ›
        </button>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/30 z-10" />
      </div>
    </div>
  );
}

export default CarouselPage;
