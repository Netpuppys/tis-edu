"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "@/components/common/Image";
import ThirdSection from "@/components/pages/home/ThirdSection";

// Note: these were previously forced client-only (`ssr: false`), which meant
// none of the homepage's real content (hero copy, stats, awards, rankings,
// testimonials, etc.) was present in the server-rendered HTML — search
// engine crawlers only ever saw a "Hero section loading..." placeholder and
// empty containers. Removing `ssr: false` restores server-side rendering
// (Next.js default) while keeping the code-splitting benefit of dynamic().
const HeroBackup = dynamic(() => import("@/components/pages/home/Hero"));
const SecondSection = dynamic(() => import("@/components/pages/home/SecondSection"));
const ActivityGrid = dynamic(() => import("@/components/pages/home/ActivityGrid"));
const FifthSection = dynamic(() => import("@/components/pages/home/FifthSection"));
const Video = dynamic(() => import("@/components/pages/home/Video"));
const TisByNumbers = dynamic(() => import("@/components/pages/home/TisByNumbers"));
const AwardSection = dynamic(() => import("@/components/pages/home/AwardSection"));
const Ranking = dynamic(() => import("@/components/pages/home/Ranking"));
const ParentsReviews = dynamic(() => import("@/components/pages/home/ParentsReviews"));
const FeaturesSection = dynamic(() => import("@/components/pages/home/FeaturesSection"));
const GoogleReviews = dynamic(() => import("@/components/pages/home/GoogleReviews"));
// const Form = dynamic(() => import("@/components/forms/AdmissionEnquiryForm"), { ssr: false });
// const Stats = dynamic(() => import("@/components/pages/home/TisByNumbersStats"), { ssr: false });
const NewStats = dynamic(() => import("@/components/pages/home/Stats"));
const Famous = dynamic(() => import("@/components/pages/home/Famous"));

const maxSections = 13;

const BackupHomeLayout = () => {
  const bubbleRef = useRef(null);
  const [scrollToSection, setScrollToSection] = useState(1);
  const handleScrollArrow = () => {
    if (scrollToSection < maxSections) {
      setScrollToSection(prev => prev + 1);
      const element = document.getElementById(`${scrollToSection}`);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="z-1 scroll-smooth">
      <div className="max-md:hidden pointer-events-none fixed z-222 box-border flex h-screen w-fit items-end justify-center bg-transparent pb-4 pl-6">
        <button className="border-none bg-transparent p-0" onClick={handleScrollArrow}>
          <Image src="/common/icons/down-arrow-doodle.svg" className="animate-scrollAnimation cursor-pointer [pointer-events:all]" alt="scroll" />
        </button>
      </div>

      <div>
        <>
          <HeroBackup bubbleRef={bubbleRef} />
          <div ref={bubbleRef}>
            <div className="w-full bg-[#b90124] md:h-60"></div>
            <SecondSection />
            <div className="z-2 overflow-hidden flex flex-col gap-6 md:gap-[2%]">
              <ThirdSection/>
              <ActivityGrid />
              <Video />
              <FifthSection />
              <NewStats />
              <Ranking />
              <Famous />
              <AwardSection />
              <TisByNumbers />
              <ParentsReviews />
              <GoogleReviews />
              <FeaturesSection />
            </div>
          </div>
        </>
      </div>
    </div>
  );
};

export default BackupHomeLayout;
