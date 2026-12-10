"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "@/components/common/Image";
import { useInView } from "react-intersection-observer";
import { Swiper, SwiperSlide } from "swiper/react";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";

const IMAGE_URL = "/common/sports/";

function FourthSection() {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  const title = (
    <>
      It’s not just a <span className="text-[#60bab1]">facility.</span> At
      Tulas it’s the <span className="text-[#60bab1]">foundation!</span>
      <br />
      <span
        ref={ref}
        className="relative text-[clamp(10px,7vw,100px)] md:text-[clamp(10px,2.5vw,100px)]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="4.58 2.97 61.39 54.41" className="absolute top-1/2 left-1/2 h-fit w-full [transform:translate(-50%,-50%)]">
          <path
            d="M49.723 17.074C28.65-5.127 2.833 3.604 6.413 30.787S51.984 68.54 62.944 34.34s-40.681-21.04-40.681-21.04"
            fill="none"
            stroke="#c09d59"
            stroke-linecap="round"
            stroke-width="3"
            className={`[stroke-dasharray:206.1999053955078px] [transition:stroke-dashoffset_1.5s_cubic-bezier(0.47,0,0.745,0.715)_0s] ${inView ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:206.1999053955078px]"}`}
          ></path>
        </svg>
        16+{" "}
      </span>
      sports curated to bring joy and discipline to your life.
    </>
  );

  const initialActivities = [
    [
      {
        id: 0,
        image: IMAGE_URL + "archery.webp",
        title: "Archery",
      },
      {
        id: 1,
        image: IMAGE_URL + "cycling.webp",
        title: "Cycling",
      },
      {
        id: 2,
        image: IMAGE_URL + "hockey.webp",
        title: "Hockey",
      },
      {
        id: 3,
        image: IMAGE_URL + "swimming.webp",
        title: "Swimming",
      },
      {
        id: 4,
        image: IMAGE_URL + "taekwando.webp",
        title: "Taekwondo",
      },
      {
        id: 5,
        image: IMAGE_URL + "football.webp",
        title: "Football",
      },
      {
        id: 6,
        image: IMAGE_URL + "shooting.webp",
        title: "Shooting Range",
      },
      {
        id: 7,
        image: IMAGE_URL + "horse-riding.webp",
        title: "Horse Riding",
      },
    ],
    [
      {
        id: 8,
        image: IMAGE_URL + "billiards-single.webp",
        title: "Billiards",
      },
      {
        id: 9,
        image: IMAGE_URL + "squash.webp",
        title: "Squash",
      },
      {
        id: 10,
        image: IMAGE_URL + "volleyball.webp",
        title: "Volleyball",
      },
      {
        id: 11,
        image: IMAGE_URL + "basketball.webp",
        title: "Basketball",
      },
      {
        id: 12,
        image: IMAGE_URL + "cricket.webp",
        title: "Cricket",
      },
      {
        id: 13,
        image: IMAGE_URL + "lawn-tennis.webp",
        title: "Lawn Tennis",
      },
      {
        id: 14,
        image: IMAGE_URL + "badminton.webp",
        title: "Badminton",
      },
      {
        id: 15,
        image: IMAGE_URL + "table-tennis.webp",
        title: "Table Tennis",
      },
      // {
      //   id: 16,
      //   image: throwball,
      //   title: "Throwball",
      // },
    ],
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const swiperRef = useRef(null); // Ref for swiper instance
  const handleBackClick = () => {
    if (swiperRef.current) {
      const prevIndex =
        currentIndex === 0 ? initialActivities.length - 1 : currentIndex - 1;
      swiperRef.current.slideTo(prevIndex); // Navigate to the previous slide
      setCurrentIndex(prevIndex); // Update state
    }
  };

  // Function to handle the "Forward" button click
  const handleForwardClick = () => {
    if (swiperRef.current) {
      const nextIndex =
        currentIndex === initialActivities.length - 1 ? 0 : currentIndex + 1;
      swiperRef.current.slideTo(nextIndex); // Navigate to the next slide
      setCurrentIndex(nextIndex); // Update state
    }
  };

  return (
    <div
      className="w-full h-full flex flex-col justify-center items-center py-2 md:py-10"
      id="4"
    >
      <div className="w-full px-3 md:px-0 h-full">
        <p className="w-full text-center font-[Mirador800] text-[#b90124] text-[clamp(10px,12vw,100px)] md:text-[clamp(10px,3.5vw,100px)]">
          Sports ?
        </p>
        <p className="w-full text-center font-[Mirador800] text-[clamp(10px,6vw,100px)] md:text-[clamp(10px,2vw,100px)] leading-tight">
          {title}
        </p>
      </div>
      <div className="w-full px-3 md:px-0 md:w-[90%] mx-auto h-full pt-6 md:pt-14">
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)} // Capture swiper instance
          onSlideChange={(swiper) => setCurrentIndex(swiper.realIndex)} // Track active slide
          slidesPerView={1} // Display one group of images at a time
          spaceBetween={0}
          loop={true} // Infinite looping
          className="w-full"
        >
          {initialActivities.map((group, index) => (
            <SwiperSlide
              key={index}
              className="flex w-full h-full justify-center mx-auto flex-wrap"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 items-center">
                {group.map((image, imgIndex) => (
                  <div key={imgIndex} className="w-full">
                    <div className="w-full h-full aspect-[1.3/1] rounded-md md:rounded-xl overflow-hidden">
                      <Image
                        src={image.image}
                        alt={image.title}
                        className="w-full h-full object-cover hover:scale-110 transition-all ease-in duration-500 "
                      />
                    </div>
                    <p className="text-center text-[#000] font-semibold font-[TTChocolates] uppercase text-[clamp(10px,4.5vw,100px)] md:text-[clamp(10px,1.3vw,100px)]">
                      {image.title}
                    </p>
                  </div>
                ))}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom dots for carousel */}
        <div className="w-full h-full flex gap-[10%] justify-center pt-8 items-center">
          <button
            onClick={handleBackClick}
            className="bg-[#b90124] w-fit text-white text-2xl rounded-full p-3 aspect-square"
          >
            <IoChevronBackOutline />
          </button>
          <div className="flex w-fit z-10 gap-2  items-center">
            {initialActivities.map((_, index) => (
              <div
                key={index}
                onClick={() => {
                  setCurrentIndex(index); // Update state
                  if (swiperRef.current) {
                    swiperRef.current.slideToLoop(index); // Navigate to the clicked slide
                  }
                }}
                className={`w-[10px] cursor-pointer h-[10px]  rounded-full ${
                  index === currentIndex
                    ? "w-[16px] h-[16px] bg-[#B90124]"
                    : " bg-[#FFC9D3]"
                }`}
              ></div>
            ))}
          </div>
          <button
            onClick={handleForwardClick}
            className="bg-[#b90124] w-fit text-white text-2xl rounded-full p-3 aspect-square"
          >
            <IoChevronForwardOutline />
          </button>
        </div>
      </div>
    </div>
  );
}

export default FourthSection;
