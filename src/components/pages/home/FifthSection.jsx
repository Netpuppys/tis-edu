"use-client";
import React from "react";
import Image from "@/components/common/Image";
function FifthSection() {
  return (
    <div className="mx-auto flex w-[90%] items-center upto-768:block" id="6">
      <div className="w-[30%] upto-768:w-full">
        <Image className="h-auto w-full [transition:transform_0.3s_ease] hover:[filter:brightness(0.6)] hover:[transform:scale(1.1)] upto-1400:w-[40%] upto-768:mx-auto upto-768:block upto-768:w-[60%]" src="/pages/home/at-tis.webp" alt="" />
      </div>

      <div className="w-[70%] upto-768:w-full">
        <p className="relative mx-auto w-[80%] text-left font-[Mirador800] text-[clamp(20px,2.2vw,50px)] leading-[normal] font-black text-[#b90124] upto-768:w-full upto-768:px-0 upto-768:py-2 upto-768:text-[clamp(15px,6.5vw,60px)]">
          At Tulas, we always ask, “What’s the secret to making school
          awesome?”
        </p>
        <p className="relative mx-auto w-[80%] p-8 font-['TT_Chocolates'] text-[clamp(18px,1.3vw,45px)] leading-[125%] font-normal text-black upto-768:w-full upto-768:px-0 upto-768:py-4 upto-768:text-[clamp(10px,4.5vw,50px)]">
          The secret to making one's school experience truly unforgettable? It’s
          all about making learning feel like an adventure—where curiosity
          leads, creativity thrives, and every day brings something new to
          discover. When students are inspired, they don’t just learn—they grow,
          explore, and shape their own futures.
          <br />
          <br />
          <span className="text-[#60bab1]">There, we cracked it!</span>
        </p>
      </div>
    </div>
  );
}

export default FifthSection;
