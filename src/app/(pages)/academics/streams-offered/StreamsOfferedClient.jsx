"use client";
import React from "react";
import Image from "@/components/common/Image";
import Header from "@/components/common/PageHeader";
import { useMobile } from "@/context/MobileContext";
import "@/styles/academics/streams-offered.css";

const IMAGE_URL = "/pages/academics/streams-offered/";

export default function StreamOffered() {
  const { isMobile } = useMobile();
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
        <div className="text-stream">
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

        {!isMobile && <Image src={IMAGE_URL + "streams.webp"} alt="" className="streams" />}
        {isMobile && <Image src={IMAGE_URL + "streams-mobile.webp"} alt="" className="streams" />}
      </div>
    </>
  );
}
