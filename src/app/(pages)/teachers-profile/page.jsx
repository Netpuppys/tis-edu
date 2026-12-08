import { pageMetadata } from "@/lib/seo";
import Header from "@/components/common/PageHeader";
import Image from "@/components/common/Image";
import SectionHeading from "@/components/common/SectionHeading";
import React from "react";

const IMAGE_URL = "/pages/teachers-profile/";

export const metadata = pageMetadata({
  title: "Teachers Profile",
  description:
    "Meet the experienced faculty team at Tulas International School, a CBSE boarding school in Dehradun dedicated to holistic student development.",
  path: "/teachers-profile/",
});

function TeachersProfile() {
  const teacherProfile = [
    {
      name: "Sandeep Dutta",
      image: IMAGE_URL + "sandeep-dutta.webp",
      designation: "Dean of Activity",
    },
    {
      name: "Sanjay Sharma",
      image: IMAGE_URL + "sanjay-sharma.webp",
      designation: "Head of Academics & HOD Humanities",
    },
    {
      name: "Jasvinder",
      image: IMAGE_URL + "jasvinder.webp",
      designation: "Dean of Publications & School Relations",
    },
    {
      name: "Ravinder Raheja",
      image: IMAGE_URL + "ravinder-raheja.webp",
      designation: "PGT- English",
    },
    {
      name: "Bhupender Singh",
      image: IMAGE_URL + "bhupender-singh.webp",
      designation: "PGT Economics",
    },
    {
      name: "Debolina Dey",
      image: IMAGE_URL + "debolina-dey.webp",
      designation: "Middle School Head",
    },
    {
      name: "Virender Anand",
      image: IMAGE_URL + "virender-anand.webp",
      designation: "PGT- Accountancy",
    },
    {
      name: "Neeraj Sharma",
      image: IMAGE_URL + "neeraj-sharma.webp",
      designation: "PGT- Geography",
    },
    {
      name: "Enoch Massey",
      image: IMAGE_URL + "enoch-massey.webp",
      designation: "Music Teacher",
    },
    {
      name: "Abhishek Kumar",
      image: IMAGE_URL + "abhishek-kumar.webp",
      designation: "Head of Boarding",
    },
    {
      name: "Neha Joshi",
      image: IMAGE_URL + "neha-joshi.webp",
      designation: "TGT- Hindi",
    },
    {
      name: "Chandni Naithani",
      image: IMAGE_URL + "chandini-naithani.webp",
      designation: "TGT- Mathematics",
    },
    {
      name: "Joy Mashi",
      image: IMAGE_URL + "joy-mashi.webp",
      designation: "Music Teacher",
    },
    {
      name: "Swati Thapa",
      image: IMAGE_URL + "swati-thapa.webp",
      designation: "PGT Psychology",
    },
    {
      name: "Ankit Semwal",
      image: IMAGE_URL + "ankit-semwal.webp",
      designation: "PGT- Physics",
    },
    {
      name: "Bijoy Halder",
      image: IMAGE_URL + "bijoy-halder.webp",
      designation: "Visual Art Teacher",
    },
    {
      name: "Siddharth Sharma",
      image: IMAGE_URL + "siddharth-sharma.webp",
      designation: "PGT Political Science",
    },
    {
      name: "Deepak Rawat",
      image: IMAGE_URL + "deepak.webp",
      designation: "PGT Physical Education",
    },
    {
      name: "Aakashdeep Rawat",
      image: IMAGE_URL + "aakashdeep-singh-rawat.webp",
      designation: "PGT- Informatics Practices",
    },
  ];
  return (
    <div>
      <Header
        title={"Teachers Profile"}
        headerImg={IMAGE_URL + "teachers.webp"}
        headerImgMobile={IMAGE_URL + "teachers.webp"}
      />
      <div className="py-8 md:py-[3%]">
        <SectionHeading className="text-[clamp(10px,7vw,50px)] px-4 md:px-0 w-fit mx-auto md:text-[clamp(10px,2.5vw,50px)] leading-tight text-[#b90124] text-center font-[TTChocolates]">
          Meet The Faculty Team
        </SectionHeading>
        <h2
          style={{ fontFamily: "TT Chocolates" }}
          className="w-full px-4 md:px-0 text-center mt-4 md:mt-8 text-[clamp(10px,4.5vw,30px)] leading-tight md:text-[clamp(10px,1.3vw,45px)]"
        >
          Meet our diverse team of World Class Professors
        </h2>
      </div>
      <div className="flex pb-8 md:pb-[3%] w-[calc(100%-8px)] md:w-[80%] mx-auto flex-wrap gap-2 md:gap-8 items-center justify-center">
        {teacherProfile.map((teachers, index) => (
          <div
            key={index}
            className="border-2 border-[#b90124] rounded-xl overflow-hidden w-[calc(50%-0.5rem)] md:w-[calc(25%-2rem)] relative"
          >
            <Image src={teachers.image} alt={teachers.name} className="w-full" />
            <div
              style={{ fontFamily: "TT Chocolates" }}
              className="absolute z-20 bottom-[5%] p-2 md:p-[4%] rounded-lg bg-white border border-[#b90124] w-[80%] left-[10%]"
            >
              <h2 className="text-[clamp(8px,3.5vw,50px)] w-full md:text-[clamp(10px,1.3vw,50px)] leading-tight text-[#b90124] text-center font-[TTChocolates]">
                {teachers.name}
              </h2>
              <h2 className="text-[clamp(6px,3vw,50px)] md:text-[clamp(10px,1vw,50px)] leading-tight text-[#2F2F2F] text-center">
                {teachers.designation}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeachersProfile;
