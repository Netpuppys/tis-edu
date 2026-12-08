"use client";
import React from "react";
import "@/styles/quick-links/newsletter.css";
import Image from "@/components/common/Image";
import Header from "@/components/common/PageHeader";

const IMAGE_URL = "/pages/newsletter/";
// Exo italic 600 for the footer on this page (was a CSS @import, which the
// bundler drops). React hoists this stylesheet into <head>.
const EXO_FONT_URL =
  "https://fonts.googleapis.com/css2?family=Exo:ital,wght@1,600&display=swap";

const NewsletterClient = () => {
  return (
    <>
      <link rel="stylesheet" href={EXO_FONT_URL} precedence="default" />
      <Header
        title={"Newsletter"}
        subtitle={
          "Follow the news, events, and achievements of students from TlS, Dehradun"
        }
        headerImg={IMAGE_URL + "newsletter.webp"}
        headerImgMobile={IMAGE_URL + "newsletter-mobile.webp"}
      />

      <div className="newsletter-main">
        <h2>
          Volume 3 <span>(2018 - 2019)</span>
        </h2>

        <div className="newsletter-card">
          <div className="newscard">
            <div className="newscard" style={{ background: "#B90124" }}>
              <Image src={IMAGE_URL + "newsletter-card.webp"} alt="newsletter" />
            </div>
            <button
              className="newsletter-btn"
              onClick={() => window.open("/MandatoryPDF/April2018.pdf", "_blank")}
            >
              DOWNLOAD PDF
            </button>
          </div>
          <div className="newscard">
            <div className="newscard" style={{ background: "#FFFF" }}>
              <Image src={IMAGE_URL + "newsletter-card.webp"} alt="newsletter" />
            </div>
            <button
              className="newsletter-btn"
              onClick={() => window.open("/MandatoryPDF/Nov2018.pdf", "_blank")}
            >
              DOWNLOAD PDF
            </button>
          </div>
          <div className="newscard">
            <div className="newscard" style={{ background: "#B90124" }}>
              <Image src={IMAGE_URL + "newsletter-card.webp"} alt="newsletter" />
            </div>
            <button
              className="newsletter-btn"
              onClick={() => window.open("/MandatoryPDF/volume3.pdf", "_blank")}
            >
              DOWNLOAD PDF
            </button>
          </div>
        </div>

        <h2>
          Volume 2 <span>(2017)</span>{" "}
        </h2>
        <div className="newsletter-card" style={{ justifyContent: "center" }}>
          <div className="newscard">
            <div className="newscard" style={{ background: "#B90124" }}>
              <Image src={IMAGE_URL + "newsletter-card.webp"} alt="newsletter" />
            </div>
            <button
              className="newsletter-btn"
              onClick={() => window.open("/MandatoryPDF/volume2.pdf", "_blank")}
            >
              DOWNLOAD PDF
            </button>
          </div>
        </div>
        <h2>
          Volume 1 <span>(2015)</span>
        </h2>
        <div className="newsletter-card" style={{ justifyContent: "center" }}>
          <div className="newscard">
            <div className="newscard" style={{ background: "#B90124" }}>
              <Image src={IMAGE_URL + "newsletter-card.webp"} alt="newsletter" />
            </div>
            <button
              className="newsletter-btn"
              onClick={() => window.open("/MandatoryPDF/Volume1.pdf", "_blank")}
            >
              DOWNLOAD PDF
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsletterClient;
