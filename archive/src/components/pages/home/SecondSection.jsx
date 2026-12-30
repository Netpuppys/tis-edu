"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { useAnimation } from "framer-motion";
// ... (unchanged imports)
import Image from "@/components/common/Image";
import Form from "@/components/forms/AdmissionEnquiryForm";

const IMAGE_URL = "/pages/home/";

function SecondSection() {
  const controls = useAnimation();

  const [scrollCount, setScrollCount] = useState(0);
  const [prevScrollY, setPrevScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;

    setScrollCount((prev) => {
      const scrollIncrement = currentScrollY > prevScrollY ? 1 : -1;
      return prev + scrollIncrement;
    });

    setPrevScrollY(currentScrollY);
  }, [prevScrollY]);

  const handleMouseMove = useCallback((event) => {
    const mouseX = event.clientX / window.innerWidth - 0.5;
    setScrollCount((prev) => prev + mouseX * 10);
  }, []);

  useEffect(() => {
    const handleIntersection = (entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        setIsVisible(true);
        window.addEventListener("scroll", handleScroll);
        window.addEventListener("mousemove", handleMouseMove);
      } else {
        setIsVisible(false);
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("mousemove", handleMouseMove);
      }
    };

    const observer = new IntersectionObserver(handleIntersection);

    if (typeof window !== "undefined" && sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [handleScroll, handleMouseMove, sectionRef]);

  useEffect(() => {
    if (isVisible) {
      controls.start({ width: `${scrollCount}rem` });
    }
  }, [scrollCount, isVisible, controls]);

  const cardData = [
    {
      id: "school",
      title: "School Life",
      subTitle: "Overall in Here",
      bgImage: IMAGE_URL + "school-life-bg.webp",
      icon: IMAGE_URL + "school-icon.webp",
    },
    {
      id: "boarding",
      title: "Boarding School",
      subTitle: "Getting Diploma",
      bgImage: IMAGE_URL + "boarding-school-bg.webp",
      icon: IMAGE_URL + "boarding-school-icon.webp",
    },
    {
      id: "athletics",
      title: "Athletics",
      subTitle: "Sports Club",
      bgImage: IMAGE_URL + "athletics-bg.webp",
      icon: IMAGE_URL + "athletics-icon.webp",
    },
    {
      id: "social",
      title: "Social",
      subTitle: "Overall in Here",
      bgImage: IMAGE_URL + "socail-bg.webp",
      icon: IMAGE_URL + "social-icon.webp",
    },
  ];

  return (
    <div className="relative" id="2">
      <div className="w-full bg-[#b90124] md:h-[2rem] absolute z-50 rounded-b-[60px]"></div>
      <Form />
      <div className="box-border flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#b90124] max-[769px]:h-[34vh]">
        <div className="relative flex h-screen w-screen flex-col content-end justify-end overflow-hidden">
          <div className="h-screen w-full [background:linear-gradient(0deg,rgba(0,0,0,0.3)_0%,rgba(0,0,0,0.3)_100%),url(/common/backgrounds/school-top-view.webp)_lightgray_50%_/_cover_no-repeat] [box-shadow:0px_4px_13.9px_0px_rgba(0,0,0,0.25)] max-[769px]:h-[60vh]"></div>
          {/* <div className="cards-div-second">
          {cardData.map((item) => (
            <div key={item.id} className="card">
              <Image src={item.bgImage} className="card-bg" alt={item.title} />
              <>
                <Image src={item.icon} className="icon" alt="icon" />
                <h2 className="title">{item.title}</h2>
                <h3 className="sub-title">{item.subTitle}</h3> 
              </>
            </div>
          ))}
        </div> */}
        </div>
      </div>
    </div>
  );
}

export default SecondSection;
