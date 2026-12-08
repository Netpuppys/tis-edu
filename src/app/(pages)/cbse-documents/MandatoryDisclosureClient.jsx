"use client";
import React from "react";
import Header from "@/components/common/PageHeader";
import "@/styles/mandatory-disclosure/mandatory-disclosure.css";
import { Download } from "@mui/icons-material";
import Image from "@/components/common/Image";
export default function MandatoryDisclosureClient() {
  const documents = [
    { name: "Mandatory Disclosure file", link: "/newpdf/Mandatory Disclosure Details _ SARAS 7.0.pdf" },
    { name: "Copies of Affiliation and Extension", link: "/newpdf/Copies of Affiliation and Extension.pdf" },
    { name: "Copies of Trust", link: "/newpdf/Copies of Trust.pdf" },
    { name: "Copy of NOC", link: "/newpdf/Copy of NOC.pdf" },
    { name: "Copy of Recognition Certificate", link: "/newpdf/Copy of Recognition Certificate.pdf" },
    { name: "Copy of Valid Building Safety Certificate", link: "/newpdf/Copy of Valid Building Safety Certificate.pdf" },
    { name: "Copy of Fire Safety Certificate", link: "/newpdf/Copy of Fire Safety Certificate.pdf" },
    { name: "Copy of Water, Health, and Sanitation", link: "/newpdf/Copy of Water, Health, and Sanitation.pdf" },
    { name: "Fee Structure of the School", link: "/newpdf/Fee Structure of the School.pdf" },
    { name: "Annual Academic Calender", link: "/newpdf/Annual Academic Calender.pdf" },
    { name: "List of School Management Committee", link: "/newpdf/List of School Management Committee.pdf" },
    { name: "List of parents Teacher Association", link: "/newpdf/List of parents Teacher Association.pdf" },
    { name: "Last Three Year Result", link: "/newpdf/Last Three Year Result.pdf" },
  ];

  return (
    <>
      <Header
        title={"Mandatory Disclosure"}
        subtitle={
          "TIS sparks journey of the mind that guide students throughout their lives"
        }
        headerImg="/pages/cbse-documents/mandatory-disclosure.webp"
        headerImgMobile="/pages/cbse-documents/mandatory-disclosure-mobile.webp"
      />
      <div className="container-mandatory">
        <div className="grid">
          {documents.map((document) => (
            <div className="card-mandatory " key={document.name}>
              <div className="card-content">
                <Image src="/pages/cbse-documents/pd-ficon.webp" alt="PDF icon" />
                <h3>{document.name}</h3>
                <button
                  onClick={() => window.open(document.link, "_blank")}
                  className="download-button"
                >
                  <Download />
                  Download PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
