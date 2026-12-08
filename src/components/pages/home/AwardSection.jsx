"use client"

import React, { useEffect, useState } from "react";
import { useMobile } from "@/context/MobileContext";
import { FaArrowsRotate, FaRightLong } from "react-icons/fa6";
import Image from "@/components/common/Image";
import "@/styles/home/award-section.css";
import { useUtmParams } from "@/context/UtmContext";

const IMAGE_URL = "/common/awards/";

function AwardSection() {
  const { isMobile } = useMobile();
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
    const positionClasses = ["topy", "lefty", "bottomy", "righty"];
    return positionClasses[index % positionClasses.length];
  }

  return (
    <div className="Award-section-main-div" id="10">
      <div className="title-div">
        <p className="Awardstitle">Awards</p>
        <p className="title">{title}</p>
        {/* <p className="sub-title">{subTitle}</p> */}
      </div>
      <div className="activities-div">
        {activity.slice(0, 3).map((activityItem, index) => (
          <div
            key={activityItem.id}
            className={`activity-div ${getPositionClassName(index)}`}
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
      {!isMobile && (
        <>
          <div className="btn-div">
            <button className="see-more-btn" onClick={rearrangeActivities}>
              <Image src="/common/icons/see-more-text.webp" className="btn-img" alt="See More" />
              <div className="red-bg-btn">
                <FaArrowsRotate />
              </div>
            </button>
          </div>
          <button
            onClick={handleMoreAwards}
            className="invisible see-all py-2 scale-90 hover:scale-100 transition-all ease-in duration-200 px-10 border-2 flex items-center justify-center uppercase text-[clamp(10px,4.5vw,30px)] md:text-[clamp(10px,1.3vw,45px)] leading-tight rounded-full text-[#5E5E5E] font-black font-[TTChocolatesBold] border-[#DBC79F]"
          >
            See All Awards{" "}
            <span className="text-[#DBC79F] font-light font-[TTChocolates] ml-[10%] text-[clamp(10px,6vw,30px)] md:text-[clamp(10px,1.7vw,45px)] leading-none">
              <FaRightLong />
            </span>
          </button>
        </>
      )}

      <div className="see-more-mobile">
        <button
          onClick={handleMoreAwards}
          className="see-more-mobile-button"
          alt=""
        >
          See All Awards
        </button>
      </div>
    </div>
  );
}

export default AwardSection;
