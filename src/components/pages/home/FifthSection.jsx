"use-client";
import React from "react";
import "@/styles/home/fifth-section.css";
import Image from "@/components/common/Image";
function FifthSection() {
  return (
    <div className="at_Tis" id="6">
      <div className="image-tis">
        <Image className="at_TIS_img" src="/pages/home/at-tis.webp" alt="" />
      </div>

      <div className="text-div-atTis">
        <p className="title">
          At Tulas, we always ask, “What’s the secret to making school
          awesome?”
        </p>
        <p className="AtTisdescription">
          The secret to making one's school experience truly unforgettable? It’s
          all about making learning feel like an adventure—where curiosity
          leads, creativity thrives, and every day brings something new to
          discover. When students are inspired, they don’t just learn—they grow,
          explore, and shape their own futures.
          <br />
          <br />
          <span className="text-[#60bab1]">There, we cracked it!</span>
        </p>
      </div>
    </div>
  );
}

export default FifthSection;
