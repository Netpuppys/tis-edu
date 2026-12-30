"use client";
import React from "react";
import Image from "@/components/common/Image";
import SectionHeading from "@/components/common/SectionHeading";
import Header from "@/components/common/PageHeader";

const IMAGE_URL = "/pages/academics/international-tie-ups/";

export default function InternationaltieUps() {
  const logos1 = [
    IMAGE_URL + "1.webp",
    IMAGE_URL + "2.webp",
    IMAGE_URL + "3.webp",
    IMAGE_URL + "4.webp",
    IMAGE_URL + "5.webp",
    IMAGE_URL + "6.webp",
    IMAGE_URL + "7.webp",
    IMAGE_URL + "8.webp",
    IMAGE_URL + "9.webp",
    IMAGE_URL + "10.webp",
    IMAGE_URL + "11.webp",
    IMAGE_URL + "12.webp",
    IMAGE_URL + "13.webp",
    IMAGE_URL + "14.webp",
    IMAGE_URL + "15.webp",
    IMAGE_URL + "16.webp",
    IMAGE_URL + "17.webp",
    IMAGE_URL + "18.webp",
    IMAGE_URL + "19.webp",
    IMAGE_URL + "20.webp",
    IMAGE_URL + "21.webp",
    IMAGE_URL + "22.webp",
    IMAGE_URL + "23.webp",
    IMAGE_URL + "24.webp",
    IMAGE_URL + "25.webp",
    IMAGE_URL + "26.webp",
    IMAGE_URL + "27.webp",
    IMAGE_URL + "28.webp",
    IMAGE_URL + "29.webp",
    IMAGE_URL + "30.webp",
    IMAGE_URL + "31.webp",
    IMAGE_URL + "32.webp",
    IMAGE_URL + "33.webp",
    IMAGE_URL + "34.webp",
    IMAGE_URL + "35.webp",
    IMAGE_URL + "36.webp",
    IMAGE_URL + "37.webp",
    IMAGE_URL + "38.webp",
    IMAGE_URL + "39.webp",
    IMAGE_URL + "40.webp",
    IMAGE_URL + "41.webp",
    IMAGE_URL + "42.webp",
    IMAGE_URL + "43.webp",
    IMAGE_URL + "44.webp",
    IMAGE_URL + "45.webp",
    IMAGE_URL + "46.webp",
    IMAGE_URL + "47.webp",
    IMAGE_URL + "48.webp",
    IMAGE_URL + "49.webp",
    IMAGE_URL + "50.webp",
    IMAGE_URL + "51.webp",
    IMAGE_URL + "52.webp",
  ];
  const logos2 = [
    IMAGE_URL + "53.webp",
    IMAGE_URL + "54.webp",
    IMAGE_URL + "55.webp",
    IMAGE_URL + "56.webp",
    IMAGE_URL + "57.webp",
    IMAGE_URL + "58.webp",
    IMAGE_URL + "59.webp",
    IMAGE_URL + "60.webp",
    IMAGE_URL + "61.webp",
    IMAGE_URL + "62.webp",
    IMAGE_URL + "63.webp",
    IMAGE_URL + "64.webp",
    IMAGE_URL + "65.webp",
    IMAGE_URL + "66.webp",
    IMAGE_URL + "67.webp",
    IMAGE_URL + "68.webp",
    IMAGE_URL + "69.webp",
    IMAGE_URL + "70.webp",
    IMAGE_URL + "71.webp",
    IMAGE_URL + "72.webp",
    IMAGE_URL + "73.webp",
    IMAGE_URL + "74.webp",
    IMAGE_URL + "75.webp",
    IMAGE_URL + "76.webp",
    IMAGE_URL + "77.webp",
    IMAGE_URL + "78.webp",
    IMAGE_URL + "79.webp",
    IMAGE_URL + "80.webp",
    IMAGE_URL + "81.webp",
    IMAGE_URL + "82.webp",
    IMAGE_URL + "83.webp",
    IMAGE_URL + "84.webp",
    IMAGE_URL + "85.webp",
    IMAGE_URL + "86.webp",
    IMAGE_URL + "87.webp",
    IMAGE_URL + "88.webp",
    IMAGE_URL + "89.webp",
    IMAGE_URL + "90.webp",
    IMAGE_URL + "91.webp",
    IMAGE_URL + "92.webp",
    IMAGE_URL + "93.webp",
    IMAGE_URL + "94.webp",
    IMAGE_URL + "95.webp",
    IMAGE_URL + "96.webp",
    IMAGE_URL + "97.webp",
    IMAGE_URL + "98.webp",
    IMAGE_URL + "99.webp",
    IMAGE_URL + "100.webp",
    IMAGE_URL + "101.webp",
    IMAGE_URL + "102.webp",
    IMAGE_URL + "103.webp",
    IMAGE_URL + "104.webp",
  ];
  const names = [
    "Sameen Ul Haque (Middlesex University, Dubai)",
    "Gurewak Thiara (Nova Scotia Community College, Canada)",
    "Mohit Reddhu (Canberra Business & Tech College Canberra, Australia)",
    "Ashish Vats (Karaganda Medical University Kazakhstan, Russia)",
    "Megha Sarkar (Amity Law School Noida, India)",
    "Mangalsana Rajkumar (Sri Siddharth Institute of Medical Sciences & Research Centre, Manipur, India)",
    "Smriti Bisht (Delhi University, India)",
    "Vandit Agarwal (VIT Pune, India)",
    "Ansh Balana (Jain University Bangalore, India)",
    "Saud Al Rashid Para (Shaheed Bhagat Singh College, Delhi University, India)",
    "Archie (Symbiosis College of Arts and Commerce Pune, India)",
    "Krati (Symbiosis College of Arts and Commerce Pune, India)",
    "Kushi Raj (Ramanujan College, Delhi University, India)",
    "Smriti (Dayal Singh College, Delhi University, India)",
    "Divya Rani (Bennett University, Noida)",
  ];
  const names2 = [
    "Shahzaib Rafiq (Hansraj College, Delhi University, India)",
    "Diksha Jain (Royal Global University Assam, India)",
    "Aditi Bharti (Delta Medical College Dhaka, Bangladesh)",
    "Aashima (NIFT Jodhpur, India)",
    "Anmol Agarwal (SRM University Chennai, India)",
    "Ritashma Rana (University of Swansea, UK)",
    "Arjot Kaur Sandhu (University of Texas, US)",
    "Nitima Gautam (VIT Bangalore, India)",
    "Rishab Jain (NSIT Delhi, India)",
    "Yash Goyal (Christ University Bangalore, India)",
    "Himanshu (SRCC Delhi, India)",
    "Eshika Bhatt (Indian Institute of Psychology & Research Bangalore, India)",
    "Jhanvi Agarwal (SRM University Chennai, India)",
    "Yaman Sharma (VIT, India)",
    "Soham Patel (Vishwakarma Institute of Information Technology, Pune)",
    "Tanish Jaiswal (VIT Vellore)",
  ];
  return (
    <>
      <Header
        title={"International Tie-Ups"}
        subtitle={
          "International Partnerships for Enriched Learning and Cross-Cultural Engagement"
        }
        headerImg={IMAGE_URL + "international-header.webp"}
        headerImgMobile={IMAGE_URL + "international-header-mobile.webp"}
      />
      <div className="flex py-8 md:py-[3%] flex-wrap justify-center items-center w-[95%] md:w-[90%] mx-auto gap-4 md:gap-8">
        {logos1.map((logo, index) => (
          <div
            key={index}
            className="w-[calc(25%-1rem)] md:w-[calc(12.5%-2rem)] aspect-square flex justify-center items-center"
          >
            <Image src={logo} alt="" className="w-full h-fit" />
          </div>
        ))}
      </div>
      <div className="bg-[#b90124] w-full">
        <div
          style={{
            fontFamily: "TT Chocolates",
          }}
          className="w-full md:w-[75%] text-white mx-auto p-8 md:p-[3%] text-[clamp(10px,4.5vw,30px)] md:text-[clamp(10px,1.3vw,45px)] leading-tight"
        >
          Academic collaborations open doors to numerous benefits for students.
          A tie-up with international universities or schools brings incredible
          opportunities for growth.
          <br />
          <br />
          Exchange programs offer exposure to different educational systems and
          cultures, helping the students become well-rounded global citizens. At
          Tulas the exchange programs offer valuable opportunities, including:
          <br />
          <ul className="list-disc ml-5">
            <li>Cultural immersion and broadened perspectives</li>
            <li>
              Development of essential skills like communication and
              adaptability
            </li>
            <li>Building global connections for future opportunities</li>
            <li>Enhanced independence, resilience, and global awareness</li>
          </ul>
          <br />
          Moreover, when foreign students and teachers visit domestic schools,
          they bring valuable insights, boosting the school’s global reputation.
          Such partnerships also make future admissions smoother by fostering
          connections with international institutions.
        </div>
      </div>
      <div className="flex py-8 md:py-[3%] flex-wrap justify-center items-center w-[95%] md:w-[90%] mx-auto gap-4 md:gap-8">
        {logos2.map((logo, index) => (
          <div
            key={index}
            className="w-[calc(25%-1rem)] md:w-[calc(12.5%-2rem)] aspect-square flex justify-center items-center"
          >
            <Image src={logo} alt="" className="w-full h-fit" />
          </div>
        ))}
      </div>
      <div className="py-8 md:py-[3%]">
        <SectionHeading>
          Students College and{" "}
          <span className="text-[#b90124]">Universities Placement</span>
        </SectionHeading>
      </div>
      <div className="w-full md:w-[85%] mx-auto px-3 md:px-0 pb-8 md:pb-[3%] flex gap-6 justify-evenly">
        <ul className="w-fit list-disc ml-5">
          {names.map((name, index) => (
            <li
              style={{
                fontFamily: "TT Chocolates",
              }}
              key={index}
              className="text-black text-[clamp(10px,4vw,30px)] md:text-[clamp(10px,1.3vw,45px)] leading-tight"
            >
              {name}
            </li>
          ))}
        </ul>
        <ul className="w-fit list-disc ml-5">
          {names2.map((name, index) => (
            <li
              style={{
                fontFamily: "TT Chocolates",
              }}
              key={index}
              className="text-black text-[clamp(10px,4vw,30px)] md:text-[clamp(10px,1.3vw,45px)] leading-tight"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
