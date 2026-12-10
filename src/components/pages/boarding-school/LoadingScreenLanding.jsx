"use client";

import React, { useEffect, useState } from "react";
import AOS from "aos";

function LoadingScreenLanding() {

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
    AOS.init();
  }, []);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    // Trigger the animation when the component is mounted
    setIsActive(true);
  }, []);
  return (
    <div className="fixed z-999 flex h-screen w-screen items-center justify-center bg-[#b90124]">
      <div className="relative flex w-1/2 flex-col items-center justify-center gap-[2vh] text-center upto-768:box-border upto-768:w-full upto-768:gap-[1vh] upto-768:px-[15%] upto-768:text-left">
        <p className="animate-loading-top text-[11vh] m-0 font-['PF_din_Display'] leading-[2.875rem] font-semibold not-italic tracking-[0.125rem] text-white uppercase opacity-0 upto-768:text-[2.5rem]">
          LET&apos;S DO <span className="text-[13vh] leading-[15vh] normal-case m-0 font-['Mirador',sans-serif] font-black italic text-white [text-shadow:0px_15px_15px_rgba(0,0,0,0.16)] upto-768:text-[3.75rem] upto-768:leading-[3.75rem]">it</span>
        </p>
        <p className="animate-loading-mid text-[9vh] m-0 font-['PF_din_Display'] leading-[2.875rem] font-semibold not-italic tracking-[0.125rem] text-white uppercase opacity-0 upto-768:text-[2.5rem]">with</p>
        <p className="animate-loading-bottom pt-[1vh] text-[13vh] leading-[13vh] capitalize m-0 font-['Mirador',sans-serif] font-black italic text-white [text-shadow:0px_15px_15px_rgba(0,0,0,0.16)] upto-768:text-[3.75rem] upto-768:leading-[3.75rem]">
          Tulas{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 268.317 14.075"
                      >
            <path
              id="mainTextScribble"
              d="M404.67,1796.978c47.813-3.483,110.6-.1,152.153-3.214s113.059,2.5,113.059,2.5-196.62,2.328-239.976,5.307c85.143,5.178,211.34,0,211.34,0"
              transform="translate(-403.065 -1791.313)"
              fill="none"
              stroke="#c09d59"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              className={`[stroke-dasharray:718.8487548828125px] [transition:stroke-dashoffset_1s_cubic-bezier(0.47,0,0.745,0.715)_0s] ${isActive ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:718.8487548828125px]"}`}
            />
          </svg>
        </p>
      </div>
    </div>
  );
}

export default LoadingScreenLanding;
