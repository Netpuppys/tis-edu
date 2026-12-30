"use client";
import React from "react";
import Image from "@/components/common/Image";
import Header from "@/components/common/PageHeader";

const IMAGE_URL = "/pages/newsletter/";
// Exo italic 600 for the footer on this page (was a CSS @import, which the
// bundler drops). React hoists this stylesheet into <head>.
const EXO_FONT_URL =
  "https://fonts.googleapis.com/css2?family=Exo:ital,wght@1,600&display=swap";

// Volume headings, card rows, cards (nested twice, so opacity compounds) and buttons.
const HEADING =
  "relative mx-auto my-8 w-fit border-b-2 border-b-[#b90124] text-center font-[Mirador800] text-[clamp(20px,2.5vw,50px)] leading-[64px] font-bold text-black max-[770px]:my-4 max-[770px]:text-[30px]";
const CARDS = "mb-8 flex flex-row flex-wrap justify-around gap-8 max-[770px]:justify-center";
const CARD = "flex w-64 flex-col items-center justify-center gap-8 p-8 opacity-90 hover:opacity-100 max-[1401px]:w-56";
const BUTTON =
  "h-10 w-full cursor-pointer border-none bg-[#b90124] font-[Mirador100] text-[16px] leading-[26px] font-normal text-white uppercase fill-black";

const NewsletterClient = () => {
  return (
    <>
      <link rel="stylesheet" href={EXO_FONT_URL} precedence="default" />
      <Header
        title={"Newsletter"}
        subtitle={
          "Follow the news, events, and achievements of students from TlS, Dehradun"
        }
        headerImg={IMAGE_URL + "newsletter.webp"}
        headerImgMobile={IMAGE_URL + "newsletter-mobile.webp"}
      />

      <div className="relative mx-auto w-[90%]">
        <h2 className={HEADING}>
          Volume 3 <span className="text-[#b90124]">(2018 - 2019)</span>
        </h2>

        <div className={CARDS}>
          <div className={CARD}>
            <div className={CARD} style={{ background: "#B90124" }}>
              <Image src={IMAGE_URL + "newsletter-card.webp"} alt="newsletter" className="h-auto w-60 max-[1401px]:w-48" />
            </div>
            <button
              className={BUTTON}
              onClick={() => window.open("/MandatoryPDF/April2018.pdf", "_blank")}
            >
              DOWNLOAD PDF
            </button>
          </div>
          <div className={CARD}>
            <div className={CARD} style={{ background: "#FFFF" }}>
              <Image src={IMAGE_URL + "newsletter-card.webp"} alt="newsletter" className="h-auto w-60 max-[1401px]:w-48" />
            </div>
            <button
              className={BUTTON}
              onClick={() => window.open("/MandatoryPDF/Nov2018.pdf", "_blank")}
            >
              DOWNLOAD PDF
            </button>
          </div>
          <div className={CARD}>
            <div className={CARD} style={{ background: "#B90124" }}>
              <Image src={IMAGE_URL + "newsletter-card.webp"} alt="newsletter" className="h-auto w-60 max-[1401px]:w-48" />
            </div>
            <button
              className={BUTTON}
              onClick={() => window.open("/MandatoryPDF/volume3.pdf", "_blank")}
            >
              DOWNLOAD PDF
            </button>
          </div>
        </div>

        <h2 className={HEADING}>
          Volume 2 <span className="text-[#b90124]">(2017)</span>{" "}
        </h2>
        <div className={CARDS} style={{ justifyContent: "center" }}>
          <div className={CARD}>
            <div className={CARD} style={{ background: "#B90124" }}>
              <Image src={IMAGE_URL + "newsletter-card.webp"} alt="newsletter" className="h-auto w-60 max-[1401px]:w-48" />
            </div>
            <button
              className={BUTTON}
              onClick={() => window.open("/MandatoryPDF/volume2.pdf", "_blank")}
            >
              DOWNLOAD PDF
            </button>
          </div>
        </div>
        <h2 className={HEADING}>
          Volume 1 <span className="text-[#b90124]">(2015)</span>
        </h2>
        <div className={CARDS} style={{ justifyContent: "center" }}>
          <div className={CARD}>
            <div className={CARD} style={{ background: "#B90124" }}>
              <Image src={IMAGE_URL + "newsletter-card.webp"} alt="newsletter" className="h-auto w-60 max-[1401px]:w-48" />
            </div>
            <button
              className={BUTTON}
              onClick={() => window.open("/MandatoryPDF/Volume1.pdf", "_blank")}
            >
              DOWNLOAD PDF
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsletterClient;
