import React from "react";

// Filled text is white; the outlined copy (layered on top) is a thin white stroke.
const OUTLINE = "text-transparent [text-shadow:none] [-webkit-text-stroke-width:0.3px] [-webkit-text-stroke-color:white]";
const MOBILE_SIZE = "max-[769px]:text-[12vw] max-[769px]:leading-[12vw] max-[769px]:tracking-[0.5vw]";
function HeroText(props) {
  const isFilledText = props.isFilledText;

  return (
    <div className="relative flex h-screen w-screen items-center justify-center">
      <div className="relative flex w-[70%] flex-col items-center justify-center text-center max-[769px]:box-border max-[769px]:w-full max-[769px]:gap-[1vh] max-[769px]:px-[10%] max-[769px]:text-left">
        <p className={`m-0 text-center font-[PFDinTextPro] text-[7vw] leading-[7vw] font-black not-italic tracking-normal ${MOBILE_SIZE} ${isFilledText ? "text-white" : OUTLINE}`}>
          LET&apos;S DO{" "}
          <span className={`m-0 text-center font-[Mirador800] text-[7vw] leading-[7vw] font-black normal-case ${MOBILE_SIZE} ${isFilledText ? `text-white [text-shadow:0px_15px_15px_rgba(0,0,0,0.16)]` : OUTLINE}`}>it</span>
        </p>

        <h3
          className={`m-0 text-center font-[Mirador800] text-[7vw] leading-[7vw] font-black capitalize ${MOBILE_SIZE} ${isFilledText ? `text-white [text-shadow:0px_15px_15px_rgba(0,0,0,0.16)]` : OUTLINE}`}
        >
          <span
            className={isFilledText ? undefined : OUTLINE}
            style={{
              fontStyle: "normal",
              fontWeight: "900",
              fontFamily: "PFDinTextPro",
            }}
          >
            with
          </span>{" "}
          Tulas
        </h3>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-[60%] md:w-[30%] h-fit mx-auto"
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
          />
        </svg>
      </div>
    </div>
  );
}

export default HeroText;
