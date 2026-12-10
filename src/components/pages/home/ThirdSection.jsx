import React from "react";
import Image from "@/components/common/Image";
function ThirdSection() {
  const title1 =
    "“We feel supported in what we do and nudged further to do more”";
  const title2 =
    "“Tulas helped me thrive and become the best version of myself”";

  const para1 =
    "At Tulas, we believe in bringing out the best in every student—whether it’s academics, music, art, or drama. With the right support and inspiration, creativity finds its way. For us, school isn’t just about lessons, it’s about endless opportunities waiting to be explored.";
  const para2 =
    "When you choose a school that chooses you, it becomes more than just a place to learn—it becomes a place to belong, grow, and shine. At Tulas International School, we see the potential in every student and help them bring it to life.";

  return (
    <div className="box-border h-fit w-full px-[10%] pt-12 upto-768:px-0 upto-768:pt-8" id="3">
      <div className="flex w-full flex-row items-center justify-evenly gap-4 upto-768:block upto-768:gap-0">
        <div className="self-center" style={{ width: "90%" }}>
          <h2 className="text-left font-['PF_din_Display'] text-[40px] font-thin not-italic text-[#b90124] upto-1400:text-[25px] upto-768:px-4 upto-768:py-0 upto-768:text-[22px]">{title1}</h2>
          <p className="text-left font-['PF_din_Display100'] text-[27px] leading-[35px] font-extralight not-italic tracking-[0.03em] text-[#262626] upto-1400:text-[18px] upto-1400:leading-[25px] upto-768:px-4 upto-768:pt-0 upto-768:pb-[1.4rem] upto-768:text-[18px]">{para1}</p>
        </div>

        <div className="group/img">
          <Image src="/pages/home/lady-in-pink.webp" className="h-auto self-center [transition:transform_0.3s_ease] hover:bottom-0 hover:[filter:brightness(70%)] upto-1400:w-[60%] upto-768:mx-4 upto-768:w-[60%] group-hover/img:[transform:scale(1.1)]" alt="" />
        </div>
      </div>

      <div className="flex w-full items-center justify-end">
        <Image src="/pages/home/made-for-future.webp" className="h-auto self-center [transition:transform_0.3s_ease] hover:bottom-0 hover:[filter:brightness(70%)] upto-1400:w-[60%] upto-768:mx-4 upto-768:w-[60%]" alt="" />
      </div>

      <div className="flex w-full flex-row items-center justify-evenly gap-4 upto-768:block upto-768:gap-0">
        <div className="group/img">
          <Image src="/pages/home/man-in-blue.webp" className="h-auto self-center [transition:transform_0.3s_ease] hover:bottom-0 hover:[filter:brightness(70%)] upto-1400:w-[60%] upto-768:mx-4 upto-768:w-[60%] group-hover/img:[transform:scale(1.1)]" alt="" />
        </div>
        <div className="self-center" style={{ width: "90%" }}>
          <h2 className="text-left font-['PF_din_Display'] text-[40px] font-thin not-italic text-[#b90124] upto-1400:text-[25px] upto-768:px-4 upto-768:py-0 upto-768:text-[22px]">{title2}</h2>
          <p className="text-left font-['PF_din_Display100'] text-[27px] leading-[35px] font-extralight not-italic tracking-[0.03em] text-[#262626] upto-1400:text-[18px] upto-1400:leading-[25px] upto-768:px-4 upto-768:pt-0 upto-768:pb-[1.4rem] upto-768:text-[18px]">{para2}</p>
        </div>
      </div>
    </div>
  );
}

export default ThirdSection;
