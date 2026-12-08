"use client";
import React from "react";
import Image from "@/components/common/Image";
import Header from "@/components/common/PageHeader";
import { useMobile } from "@/context/MobileContext";

const IMAGE_URL = "/pages/boarding-life/facilities/";

function Facility() {
  const { isMobile } = useMobile();
  const BannerText =
    "At TIS, students find safety, support, and the perfect space to excel";
  const cards = [
    {
      icon: IMAGE_URL + "ambulance.webp",
      title: "24/7 Ambulance Service",
      description: "Available on campus for emergencies.",
    },
    {
      icon: IMAGE_URL + "safety.webp",
      title: "Safety & Security",
      description: "24/7 CCTV surveillance placed strategically.",
    },
    {
      icon: IMAGE_URL + "sports.webp",
      title: "Sports Activities",
      description: "16+ world-class indoor and outdoor sports on campus.",
    },
    {
      icon: IMAGE_URL + "clubs.webp",
      title: "Clubs & Societies",
      description: "Platform to discover and nurture hidden talents.",
    },
    {
      icon: IMAGE_URL + "classroom.webp",
      title: "Modern Classrooms",
      description: "Well-equipped with ventilated, comfortable furniture.",
    },
    {
      icon: IMAGE_URL + "healthy.webp",
      title: "Healthy Multi-Cuisine Mess",
      description: "Nutritious vegetarian meals available.",
    },
    {
      icon: IMAGE_URL + "technically.webp",
      title: "Technically Sound Workstations",
      description: "High-tech workstations for each subject.",
    },
    {
      icon: IMAGE_URL + "unisex.webp",
      title: "Unisex Salon",
      description: "Exclusive salon services for students.",
    },
    {
      icon: IMAGE_URL + "career.webp",
      title: "Career Counselling",
      description: "Career guidance and counseling services.",
    },
    {
      icon: IMAGE_URL + "personal.webp",
      title: "Personal Counseling",
      description: "Addressing teenage issues and boarding school challenges.",
    },
    {
      icon: IMAGE_URL + "lab.webp",
      title: "Laboratories",
      description: "Well-equipped Biology, Physics, Chemistry, and IT labs.",
    },
    {
      icon: IMAGE_URL + "library.webp",
      title: "Library",
      description:
        "A spacious library with 20,000+ books and seating for over 100 students.",
    },
    {
      icon: IMAGE_URL + "hostel.webp",
      title: "Hostel",
      description:
        "Separate, well-equipped boys' and girls' hostel facilities.",
    },
    {
      icon: IMAGE_URL + "isolation.webp",
      title: "In-house Isolation Room",
      description: "With quarantine facilities for health issues.",
    },
    {
      icon: IMAGE_URL + "digital.webp",
      title: "Digital Workstations",
      description:
        "State-of-the-art interactive workstations for every subject.",
    },
    {
      icon: IMAGE_URL + "composite.webp",
      title: "Composite Lab (Einstein Lab)",
      description: "Integrated classroom and laboratory for practical learning",
    },
  ];

  return (
    <>
      <Header
        title={"Facilities"}
        headerImg={IMAGE_URL + "facilities-header.webp"}
        headerImgMobile={IMAGE_URL + "facilities-header-mobile.webp"}
        subtitle={BannerText}
      />
      <div className="py-8 md:py-14 w-[90%] md:w-[80%] mx-auto flex flex-wrap gap-4 justify-center">
        {cards.map((cards, index) => (
          <div
            key={index}
            className="w-full group relative md:w-[calc(33.33%-16px)] aspect-1.5/1 flex flex-col gap-2 cardsFacilities items-center px-[2%] overflow-hidden rounded-xl"
          >
            <div className="absolute z-10 bg-[#b90124] w-full h-full transition-all ease-in duration-500 translate-y-full group-hover:translate-y-0"></div>
            <div className="absolute z-20 transition-all ease-in duration-300 bottom-10 group-hover:top-10">
              <Image
                src={cards.icon}
                alt=""
                className="w-[95px] h-fit mx-auto"
              />
              <h3 className="font-[TTChocolatesBold] w-fit mx-auto text-[clamp(10px,4.5vw,50px)] md:text-[clamp(10px,1.3vw,50px)] text-white text-center border-b border-white">
                {cards.title}
              </h3>
              <div
                className="hidden group-hover:flex translate-y-full group-hover:translate-y-0 w-fit px-4 mx-auto text-[clamp(10px,4vw,50px)] md:text-[clamp(10px,1.2vw,50px)] text-white text-center"
                style={{
                  fontFamily: "TT Chocolates",
                }}
              >
                {cards.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Facility;
