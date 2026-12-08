"use client";
import React from "react";
import Image from "@/components/common/Image";
import SectionHeading from "@/components/common/SectionHeading";
import Header from "@/components/common/PageHeader";
import "@/styles/boarding-life/our-house-system.css";
import { useMobile } from "@/context/MobileContext";

const IMAGE_URL = "/pages/boarding-life/our-house-system/";

export default function OurHousesystem() {
  const { isMobile } = useMobile();
  return (
    <>
      <Header
        title={"Our House System "}
        subtitle={
          "Our house system builds bonds, sparks competition, and drives growth"
        }
        headerImg={IMAGE_URL + "house-system.webp"}
        headerImgMobile={IMAGE_URL + "house-system-mobile.webp"}
      />
      <h6
        style={{
          fontFamily: "TT Chocolates",
        }}
        className="w-full px-8 md:px-0 md:w-[75%] py-8 md:py-14 mx-auto text-center text-[clamp(10px,4.5vw,30px)] font-normal md:text-[clamp(10px,1.3vw,45px)] leading-tight "
      >
        There are seven houses - Olympian House, Spartan House, Trojan House,
        Titan House, Starks House, Valkyrie House, and Athena House.
      </h6>
      <div className="house-main">
        <div className="h-full md:hidden w-[90%] mx-auto">
          <Image
            src={IMAGE_URL + "house-header-mobile.webp"}
            alt=""
            className="w-full rounded-2xl h-full"
          />
        </div>
        <div className="w-[80%] mx-auto h-full hidden md:block">
          {" "}
          <Image src={IMAGE_URL + "house-header.webp"} alt="" className="w-full rounded-2xl h-full" />
        </div>
      </div>
      <div className="py-8 md:py-14">
        <SectionHeading>
          Investiture <span className="text-[#b90124]">Ceremony</span>
        </SectionHeading>
      </div>
      <div className="house-main">
        <div className="h-full md:hidden w-[90%] mx-auto">
          <Image src={IMAGE_URL + "house-mobile.webp"} alt="" className="w-full h-full" />
        </div>
        <div className="w-[80%] mx-auto h-full hidden md:block">
          {" "}
          <Image src={IMAGE_URL + "house.webp"} alt="" className="w-full h-full" />
        </div>
      </div>
      <p
        style={{
          fontFamily: "TT Chocolates",
        }}
        className="w-full px-8 md:px-0 md:w-[75%] py-8 md:py-14 mx-auto text-center text-[clamp(10px,4.5vw,30px)] font-normal md:text-[clamp(10px,1.3vw,45px)] leading-tight "
      >
        The house captains act as leaders, guiding their charges and sorting out
        their issues. They are mentors as well as mates, friendly and impartial.
        The houses act as Tulas brand ambassadors wherever they represent their
        school. The immortal phrase, ‘’All for One and One for All’’, might
        easily be applied to the seven houses at TIS! Tulas has maintained its
        reputation as the best CBSE school in Dehradun, thanks to the sterling
        work done by its places.
      </p>
    </>
  );
}
