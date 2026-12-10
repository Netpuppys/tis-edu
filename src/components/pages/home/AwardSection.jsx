"use client"

import React, { useEffect, useState } from "react";
import { FaArrowsRotate, FaRightLong } from "react-icons/fa6";
import Image from "@/components/common/Image";
import { useUtmParams } from "@/context/UtmContext";

const IMAGE_URL = "/common/awards/";

function AwardSection() {
  const utmParams = useUtmParams();
  const title =
    "We believe in celebrating the hard work and perseverance of the best!";
  const subTitle = "(Everybody Loves that)";

  const initialActivities = [
    {
      id: 0,
      image: IMAGE_URL + "top-boarding.webp",
      title: "Top Boarding School in Uttarakhand, India",
    },
    {
      id: 1,
      image: IMAGE_URL + "best-residential.webp",
      title: "Best Residential School in Uttarakhand, India",
    },

    {
      id: 2,
      image: IMAGE_URL + "uttarakhand.webp",
      title: "Uttrakhand Icon Award",
    },
    {
      id: 3,
      image: IMAGE_URL + "educational.webp",
      title: "Educational Reformer of the Year",
    },
    {
      id: 4,
      image: IMAGE_URL + "the-top.webp",
      title: "The Top School Educator Award",
    },
    {
      id: 5,
      image: IMAGE_URL + "higher.webp",
      title: "Higher Education Leader of the Year",
    },
    {
      id: 6,
      image: IMAGE_URL + "international-school.webp",
      title: "International School Award, India 2019",
    },
  ];

  const [activity, setActivity] = useState(initialActivities);

  const rearrangeActivities = () => {
    const shuffledActivities = [...activity].sort(() => Math.random() - 0.5);
    setActivity(shuffledActivities);
  };

  const handleMoreAwards = () => {
    window.location.href = `/about-tis/awards-achievements${utmParams}`;
  };

  function getPositionClassName(index) {
    // Desktop: three overlapping cards; at <=768px they stack.
    const positionClasses = [
      "absolute right-auto [transform:translate(45%,-70%)] upto-768:relative upto-768:right-0 upto-768:left-0 upto-768:mx-auto upto-768:mt-4 upto-768:[transform:translateY(1%)]",
      "absolute right-[12.5%] left-auto [transform:translateY(20%)] upto-768:relative upto-768:right-0 upto-768:left-0 upto-768:mx-auto upto-768:mt-4 upto-768:[transform:translateY(1%)]",
      "absolute right-auto left-[17%] [transform:translateY(70%)] upto-768:relative upto-768:right-0 upto-768:left-0 upto-768:mx-auto upto-768:mt-4 upto-768:[transform:translateY(1%)]",
      "relative",
    ];
    return positionClasses[index % positionClasses.length];
  }

  return (
    <div className="relative mt-12 mr-[3%] w-[97%] upto-768:my-0 upto-768:w-full" id="10">
      <div className="ml-auto w-[45%] pr-[10%] upto-768:mx-auto upto-768:w-[90%] upto-768:p-0">
        <p className="text-left font-[Mirador800] text-[70px] font-black text-[#b90124] hover:text-[#660113] upto-768:text-[55px]">Awards</p>
        <p className="text-left font-[Mirador800] text-[clamp(15px,1.6vw,45px)] leading-[1.25] font-black text-[#262626] upto-768:text-[1.2rem]">{title}</p>
        {/* <p className="sub-title">{subTitle}</p> */}
      </div>
      <div className="mt-4 flex upto-768:mt-0 upto-768:block">
        {activity.slice(0, 3).map((activityItem, index) => (
          <div
            key={activityItem.id}
            className={`w-[30%] cursor-pointer overflow-hidden rounded-[10px] [transition:transform_0.3s_ease] upto-768:h-80 upto-768:w-[90%] upto-500:h-52 ${getPositionClassName(index)}`}
            // style={{
            //   backgroundImage: `url(${activityItem.image.src})`, // Use the src attribute of the image
            //   backgroundRepeat: "no-repeat",
            //   backgroundSize: "cover",
            // }}
          >
            <Image src={activityItem.image} alt={activityItem.title} className="w-fit h-fit " />
            {/* <div className="title-div-card">
              <div
                className="card-description"
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <p
                  style={{ alignItems: "flex-start", alignSelf: "center" }}
                  className="title"
                >
                  {activityItem.title}
                </p>
              </div>
            </div> */}
          </div>
        ))}
      </div>
      <div className="relative flex items-center justify-center upto-768:hidden">
        <button className="group/more relative cursor-pointer border-none bg-transparent" onClick={rearrangeActivities}>
          <Image src="/common/icons/see-more-text.webp" className="h-auto w-40 [transform:scale(0.8)] group-hover/more:animate-award-rotate group-hover/more:[transform:rotate(-28deg)_scale(0.9)] upto-1550:w-32 upto-1250:w-24" alt="See More" />
          <div className="absolute top-1/2 left-1/2 flex aspect-square w-20 items-center justify-center rounded-[50%] bg-[#b90124] text-[2.5rem] text-white [transform:translate(-50%,-50%)_scale(1)] group-hover/more:animate-award-enlarge group-hover/more:[transform:translate(-50%,-50%)_scale(1.1)] upto-1550:w-16 upto-1550:text-[2rem] upto-1250:w-[3.2rem] upto-1250:text-[1.8rem]">
            <FaArrowsRotate />
          </div>
        </button>
      </div>
      <button
        onClick={handleMoreAwards}
        className="invisible mt-[15vw] mb-8 ml-[62%] h-auto w-1/4 upto-768:hidden py-2 scale-90 hover:scale-100 transition-all ease-in duration-200 px-10 border-2 flex items-center justify-center uppercase text-[clamp(10px,4.5vw,30px)] md:text-[clamp(10px,1.3vw,45px)] leading-tight rounded-full text-[#5E5E5E] font-black font-[TTChocolatesBold] border-[#DBC79F]"
      >
        See All Awards{" "}
        <span className="text-[#DBC79F] font-light font-[TTChocolates] ml-[10%] text-[clamp(10px,6vw,30px)] md:text-[clamp(10px,1.7vw,45px)] leading-none">
          <FaRightLong />
        </span>
      </button>

      <div className="hidden upto-768:mx-auto upto-768:mt-4 upto-768:block upto-768:h-auto upto-768:w-[90%]">
        <button
          onClick={handleMoreAwards}
          className="upto-768:flex upto-768:w-full upto-768:items-center upto-768:justify-center upto-768:rounded-[100px] upto-768:bg-[#b90124] upto-768:py-[10px] upto-768:text-[22px] upto-768:text-white"
          alt=""
        >
          See All Awards
        </button>
      </div>
    </div>
  );
}

export default AwardSection;
