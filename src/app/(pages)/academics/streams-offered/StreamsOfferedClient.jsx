"use client";
import React from "react";
import Image from "@/components/common/Image";
import Header from "@/components/common/PageHeader";

const IMAGE_URL = "/pages/academics/streams-offered/";

export default function StreamOffered() {
  const bannerText =
    "Explore your interests and build a fulfilling career";

  return (
    <>
      <Header
        title={"Streams Offered"}
        subtitle={bannerText}
        headerImg={IMAGE_URL + "streams-offered.webp"}
        headerImgMobile={IMAGE_URL + "streams-offered-mobile.webp"}
      />
      <div className="main-streams">
        <div className="mx-auto w-[60%] px-0 py-20 font-['PF_din_Display100'] text-[27px] leading-[35px] font-extralight tracking-[0.03em] text-black max-[1551px]:text-[24px] max-[769px]:w-[80%] max-[769px]:py-8 max-[769px]:text-[15px] max-[769px]:leading-[20px]">
          At TIS, we empower students to explore their passions and shape their
          future by offering three streams of study in Grade XI. Each stream is
          designed to cater to diverse interests and career aspirations. <br />
          <br />
          Streams Offered:
          <ul className="ml-5 list-disc">
            <li>Science</li>
            <li>Commerce</li>
            <li>Humanities</li>
          </ul>
          <br />
          Key Points:
          <ul className="ml-5 list-disc">
            <li>English is a compulsory subject for all students.</li>
            <li>Elective subjects are chosen based on the selected stream. </li>
            <li>
              TIS provides a diverse range of electives to match students'
              interests and career aspirations
            </li>
          </ul>
        </div>

        <Image src={IMAGE_URL + "streams.webp"} alt="" className="max-md:hidden mb-12 block h-auto w-full" />
        <Image src={IMAGE_URL + "streams-mobile.webp"} alt="" className="md:hidden mb-12 block h-auto w-full" />
      </div>
    </>
  );
}
