"use client";

import { FaWhatsapp } from "react-icons/fa";
import Image from "@/components/common/Image";
import Ranking from "@/components/pages/home/Ranking";
import TisByNumbers from "@/components/pages/home/TisByNumbers";
import ParentsReviewsLanding from "@/components/pages/home/ParentsReviewsLanding";
import { useMobile } from "@/context/MobileContext";
import { CONTACT, EXTERNAL_LINKS, SITE_NAME } from "@/lib/config";
import Banner from "./Banner";
import ImageBanner from "./ImageBanner";
import IsThisYou from "./IsThisYou";
import DiscoverSection from "./DiscoverSection";
import WebinarBlueprint from "./WebinarBlueprint";
import AboutSpeaker from "./AboutSpeaker";
import LandingFaq from "./LandingFaq";
import StressFreeParenting from "./StressFreeParenting";
import { RegisterLink, useWebinar } from "./WebinarContext";
import "@/styles/home/home-layout.css";

export default function WebinarLayout() {
  const { isMobile } = useMobile();
  const { speakerImage } = useWebinar();

  return (
    <div className="home-layout-container">
      <div>
        <div className="home-layout-allSection flex flex-col gap-12 md:gap-10">
          <div className="z-50 ">
            <Banner />
          </div>
          <ImageBanner />
          <IsThisYou />
          <ParentsReviewsLanding />
          <DiscoverSection />
          <TisByNumbers />
          <WebinarBlueprint />
          <Ranking />
          {speakerImage && <AboutSpeaker />}
          <LandingFaq />
          <StressFreeParenting />
        </div>
        <div
          style={{ fontFamily: "TT Chocolates" }}
          className="pb-14 md:pb-0 px-2 flex flex-col justify-center items-center g-[#b90124] w-full text-black"
        >
          <h4 className="text-center pt-2 md:py-2" suppressHydrationWarning>
            Copyright © {new Date().getFullYear()} {SITE_NAME}, Dehradun | All Rights Reserved
            <br />
            Designed and Managed By{" "}
            <a href={EXTERNAL_LINKS.agency} target="_blank" rel="noopener">
              NetPuppys
            </a>
          </h4>
        </div>
      </div>

      {isMobile && (
        <div
          className="fixed bottom-0 z-50 w-full bg-[#60BAB1] flex items-center"
          style={{
            paddingBottom: "env(safe-area-inset-bottom)",
            height: "calc(3rem + env(safe-area-inset-bottom))",
          }}
        >
          <RegisterLink className="w-full">
            <button className="w-full h-12 text-white flex items-center justify-center font-[TTChocolatesBold]">
              Register For Free Webinar
            </button>
          </RegisterLink>
        </div>
      )}

      <a
        href={CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="bg-[#25d366] flex justify-center items-center p-3 md:p-4 rounded-full fixed right-4 bottom-14 md:right-8 md:bottom-8 z-999999 cursor-pointer"
      >
        <FaWhatsapp className="text-white text-[30px] md:text-[40px]" />
      </a>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="fixed hidden md:block md:left-8 md:bottom-8 z-30 cursor-pointer pointer-events-auto animate-scrollAnimation"
      >
        <Image src="/common/icons/down-arrow-doodle.svg" alt="" className="rotate-180" />
      </button>
    </div>
  );
}
