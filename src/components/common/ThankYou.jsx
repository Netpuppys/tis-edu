"use client";
import React from "react";
import { BsStars } from "react-icons/bs";
import { FaLessThan } from "react-icons/fa6";
import { FaRegSmile } from "react-icons/fa";
import Image from "@/components/common/Image";
import { useUtmParams } from "@/context/UtmContext";
// Scrolling "TIS / thank you" strip inside the black band.
const MARQUEE_TITLE =
  "self-center text-center font-[Mirador800] text-[45px] leading-[40.53px] font-black tracking-[1.4095706939697266px] text-white max-[769px]:text-[25px] max-[769px]:leading-[20.53px]";
const MARQUEE_TEXT =
  "self-center text-center font-['PF_din_Display'] text-[27px] font-extralight text-white max-[769px]:text-[15px]";

export default function ThankYouPage() {
  const utmParams = useUtmParams();
  return (
    <>
      <div className="flex flex-col items-center justify-center overflow-hidden max-[769px]:h-screen">
        <h1 className="relative pt-40 pr-0 pb-0 pl-0 text-center font-[Mirador800] text-[90px] leading-[normal] font-black tracking-[0.02em] max-[769px]:pt-20 max-[769px]:text-[40px]">
          Thank <span className="text-[#b90124]">You</span>
        </h1>
        <h2 className="relative self-center p-0 text-center font-[Mirador800] text-[90px] leading-[normal] font-black tracking-[0.02em] text-[rgba(192,157,89,1)] max-[769px]:text-[40px]">
          <BsStars />
        </h2>
        <h3 className="relative mb-20 text-center font-['PF_din_Display'] text-[27px] leading-[36px] font-medium max-[769px]:mb-4">Our Team will get in touch with you shortly...</h3>

        <button
          className="relative flex cursor-pointer justify-between gap-[10px] rounded-[4px] border-2 border-[#b90124] bg-white px-5 py-2.5 text-center font-['PF_din_Display'] text-[27px] leading-[36px] font-medium max-[769px]:text-[15px] max-[769px]:leading-[20px]"
          onClick={() => {
            window.location.href = `/${utmParams}`;
          }}
        >
          <FaLessThan style={{ alignSelf: "center" }} />
          Back to Home
        </button>
        <div className="z-9 mt-12 mr-0 mb-0 -ml-[10%] w-[120%] bg-black p-8 [transform:rotate(-8deg)] max-[769px]:p-4">
          <div className="flex animate-thank-you-marquee justify-between gap-[30px] overflow-hidden whitespace-nowrap">
            <h2 className={MARQUEE_TITLE}>TIS</h2>
            <p1 className={MARQUEE_TEXT}>thank you for being with us</p1>
            <h2 className={MARQUEE_TITLE}>TIS</h2>
            <p1 className={MARQUEE_TEXT}>thank you for being with us</p1>
            <h2 className={MARQUEE_TITLE}>TIS</h2>
            <p1 className={MARQUEE_TEXT}>thank you for being with us</p1>
            <h2 className={MARQUEE_TITLE}>TIS</h2>
            <p1 className={MARQUEE_TEXT}>thank you for being with us</p1>
          </div>
        </div>
        <Image src="/pages/admission-thank-you/thank-you.webp" alt="" className="-mt-40 h-auto w-full max-[769px]:-mt-20" />
      </div>
    </>
  );
}
