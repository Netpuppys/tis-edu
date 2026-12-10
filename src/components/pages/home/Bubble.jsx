import React from "react";
import Image from "@/components/common/Image";
function Bubble(props) {
  const imageSrc = props.image;
  const title = props.title || "TIS";

  return (
    <div className="group/bubble relative flex w-full items-center justify-center hover:[transition:500ms_ease] hover:[filter:brightness(0.6)] hover:[transform:scale(1.15)]">
      <div className="relative top-0 z-3 flex w-full items-center justify-center overflow-hidden">
        <Image src={imageSrc} className="z-1 h-auto w-full [transition:transform_0.3s_ease]" alt="events" />
        <div className="absolute z-2 w-full content-['']"></div>
      </div>
      <h2 className="absolute bottom-32 hidden text-center font-[Mirador800] text-[3rem] leading-[1.84063rem] font-semibold text-white [filter:brightness(0.9)] group-hover/bubble:z-3 group-hover/bubble:block group-hover/bubble:animate-bubble-title group-hover/bubble:opacity-100 upto-1700:bottom-14 upto-1700:text-[2rem] upto-1400:bottom-12 upto-1400:text-[1.5rem] upto-768:bottom-8 upto-768:text-[2rem]">{title}</h2>
    </div>
  );
}

export default Bubble;
