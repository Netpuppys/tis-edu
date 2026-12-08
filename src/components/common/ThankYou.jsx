"use client";
import React from "react";
import "@/styles/common/thank-you.css";
import { BsStars } from "react-icons/bs";
import { FaLessThan } from "react-icons/fa6";
import { FaRegSmile } from "react-icons/fa";
import Image from "@/components/common/Image";
import { useUtmParams } from "@/context/UtmContext";
export default function ThankYouPage() {
  const utmParams = useUtmParams();
  return (
    <>
      <div className="thank-you-page">
        <h1 className="THank">
          Thank <span>You</span>
        </h1>
        <h2 className="star">
          <BsStars />
        </h2>
        <h3>Our Team will get in touch with you shortly...</h3>

        <button
          onClick={() => {
            window.location.href = `/${utmParams}`;
          }}
        >
          <FaLessThan style={{ alignSelf: "center" }} />
          Back to Home
        </button>
        <div className="black-div">
          <div className="content">
            <h2>TIS</h2>
            <p1>thank you for being with us</p1>
            <h2>TIS</h2>
            <p1>thank you for being with us</p1>
            <h2>TIS</h2>
            <p1>thank you for being with us</p1>
            <h2>TIS</h2>
            <p1>thank you for being with us</p1>
          </div>
        </div>
        <Image src="/pages/admission-thank-you/thank-you.webp" alt="" />
      </div>
    </>
  );
}
