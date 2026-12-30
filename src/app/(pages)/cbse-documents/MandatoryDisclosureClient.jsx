"use client";
import React from "react";
import Header from "@/components/common/PageHeader";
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
      <div className="mx-32 my-20 max-[769px]:mt-12 max-[769px]:mr-[0.7rem] max-[769px]:mb-8 max-[769px]:ml-[0.8rem]">
        <div className="grid grid-cols-[repeat(3,minmax(250px,1fr))] gap-[20px] max-[769px]:grid-cols-[repeat(1,minmax(auto,1fr))]">
          {documents.map((document) => (
            <div className="rounded-[20px] p-[30px] text-center [box-shadow:0px_4px_20.6px_0px_rgba(0,0,0,0.25)]" key={document.name}>
              <div className="flex h-full flex-col items-center justify-around">
                <Image src="/pages/cbse-documents/pd-ficon.webp" alt="PDF icon" />
                <h3 className="px-0 py-4 text-center font-[Mirador800] text-[clamp(20px,1.7vw,50px)] leading-[normal] font-black text-black max-[769px]:text-[clamp(15px,6.5vw,60px)]">{document.name}</h3>
                <button
                  onClick={() => window.open(document.link, "_blank")}
                  className="flex cursor-pointer items-center justify-center gap-[10px] rounded-[29px] border-none bg-[#b90124] px-5 py-2.5 font-['TT_Chocolates'] text-[clamp(16px,1vw,50px)] leading-[normal] font-medium not-italic text-white hover:bg-[#830018] max-[769px]:px-3 max-[769px]:py-2 max-[769px]:font-['PF_din_Display'] max-[769px]:text-[clamp(12px,4.5vw,50px)] max-[769px]:leading-[20px] max-[769px]:font-extralight"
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
