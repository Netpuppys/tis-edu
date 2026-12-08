"use client";
import React from "react";
import SectionHeading from "@/components/common/SectionHeading";
import Header from "@/components/common/PageHeader";
import "@/styles/boarding-life/food-and-nutrition.css";
import { useMobile } from "@/context/MobileContext";
export default function FoodAndNutritionClient() {
  const bannerText =
    "We provide tasty meals packed with nutrients for students' best health!";
  const { isMobile } = useMobile();
  return (
    <>
      <Header
        title={"Food and Nutrition"}
        subtitle={bannerText}
        headerImg="/pages/boarding-life/food-and-nutrition/food-header.webp"
        headerImgMobile="/pages/boarding-life/food-and-nutrition/food-header-mobile.webp"
      />
      <p
        style={{
          fontFamily: "TT Chocolates",
        }}
        className="w-full py-8 md:py-[3%] px-8 md:px-0 md:w-[75%] mx-auto text-justify md:text-center text-[clamp(10px,4.5vw,30px)] leading-tight md:text-[clamp(10px,1.3vw,45px)]"
      >
       At Tulas International School, we understand that great learning begins with great nutrition. Our dining hall is not just a place to eat—it is a carefully curated environment where students receive wholesome, balanced meals to energize their day.
        <br />
        <br />
        We serve meals that are both wholesome and flavorful, ensuring every student gets the nutrients necessary for optimal growth, focus, and well-being.
      </p>
      <SectionHeading>
        What’s <span className="text-[#b90124]">Cooking?</span>
      </SectionHeading>
      <p
        style={{
          fontFamily: "TT Chocolates",
        }}
        className="w-full py-8 md:py-[3%] px-8 md:px-0 md:w-[75%] mx-auto text-justify md:text-center text-[clamp(10px,4.5vw,30px)] leading-tight md:text-[clamp(10px,1.3vw,45px)]"
      >
        Every meal at Tulas is carefully planned to nourish both body and mind. Our expert dieticians prepare wholesome, vegetarian dishes using fresh, locally sourced ingredients. From crisp vegetables and vibrant fruits to protein-rich delicacies, each plate is a thoughtful combination of taste and nutrition—designed to energize and inspire.
        <br />
        <br />
        Catering to students of all ages, our menus are carefully balanced to meet their unique nutritional needs and activity levels. With a wide variety of flavors and nutrients, every meal keeps students satisfied, focused, and ready to embrace the day ahead—showing that healthy eating can always be delicious.
      </p>
    </>
  );
}
