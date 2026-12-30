"use client"

import Image from "@/components/common/Image";
import React from "react";

const IMAGE_URL = "/common/stats/";

function NewStats() {
  const stats = [
    { number: "22", title: "ACRE POLLUTION FREE CAMPUS", icon: IMAGE_URL + "campus.webp", aspect: "1-1" },
    { number: "16+", title: "OLYMPIC SPORTS", icon: IMAGE_URL + "sports.webp", aspect: "1-1" },
    { img: IMAGE_URL + "image3.webp", aspect: "1-1" },
    {
      number: "24*7",
      title: "MEDICAL ASSISTANCE",
      icon: IMAGE_URL + "medical.webp",
      aspect: "1-1",
    },
    { img: IMAGE_URL + "image2.webp", aspect: "2-1" },
    {
      number: "6:1",
      title: "STUDENT TEACHER RATIO",
      icon: IMAGE_URL + "ratio.webp",
      aspect: "1-1",
    },
    { img: IMAGE_URL + "image1.webp", aspect: "1-1" },
    // { number: "19+", title: "YEARS OF EXPERIENCE", icon: years, aspect: "1-1" },
    // { number: "4th", title: "RANKING IN INDIA", icon: ranking, aspect: "1-1" },
    // { img: image4, aspect: "1-1" },
    // {
    //   number: "100%",
    //   title: "COLLEGE ACCEPTANCE",
    //   icon: college,
    //   aspect: "1-1",
    // },
    // { img: image5, aspect: "1-1" },
    // { number: "60%", title: "STEM PARTICIPATION", icon: stem, aspect: "1-1" },
    // { img: image6, aspect: "2-1" },
  ];

  return (
    <div id="7">
      <div className="mb-8 w-[70%] md:w-[40%] h-[2px] bg-[#60bab1] mx-auto"></div>
      <div className="grid grid-cols-2 md:grid-cols-4 w-[95%] md:w-[75%] mx-auto">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`relative group ${
              stat.aspect === "2-1"
                ? "col-span-2 aspect-2/1"
                : "col-span-1 aspect-square"
            }`}
          >
            {/* Image */}
            <div className="relative overflow-hidden w-full h-full">
              {stat.img && (
                <div className=" w-full h-full">
                  <Image
                    src={stat.img}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  {/* Animated border */}
                  <div className="absolute block top-5 md:top-10 left-5 md:left-10 h-full w-px bg-white transition-all duration-500 ease-in-out group-hover:left-0 group-hover:top-0"></div>
                  <div className="absolute block top-5 md:top-10 left-5 md:left-10 h-px w-full bg-white transition-all duration-500 ease-in-out group-hover:left-0 group-hover:top-0"></div>
                </div>
              )}
              {stat.icon && (
                <div
                  className="absolute inset-0 flex flex-col justify-center items-center text-center"
                  style={{
                    fontFamily: "TT Chocolates",
                  }}
                >
                  <Image src={stat.icon} alt="" className="w-fit h-fit mb-3" />
                  <h3 className="text-[#3D3D3D] text-[clamp(10px,6vw,70px)] md:text-[clamp(10px,3vw,70px)] font-light">
                    {stat.number}
                  </h3>
                  <h3 className="text-[clamp(10px,3.5vw,70px)] md:text-[clamp(10px,1.1vw,70px)] text-[#707070]">
                    {stat.title}
                  </h3>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 w-[70%] md:w-[40%] h-[2px] bg-[#60bab1] mx-auto"></div>
    </div>
  );
}
export default NewStats;
