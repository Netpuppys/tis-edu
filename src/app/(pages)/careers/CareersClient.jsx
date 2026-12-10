import React from "react";
import Header from "@/components/common/PageHeader";

// Body text, headings and the two "apply" links.
const P = "mx-auto w-[60%] font-['PF_din_Display100'] text-[27px] leading-[35px] font-extralight tracking-[0.03em] text-black upto-1550:text-[24px] upto-768:w-[80%] upto-768:text-[15px] upto-768:leading-[20px]";
const H2 = "mx-auto my-8 text-center font-[Mirador800] text-[45px] leading-[normal] font-black text-black upto-1550:text-[40px] upto-768:my-4 upto-768:text-[20px]";
const LINK = "mx-auto mb-4 flex w-1/2 cursor-pointer justify-center border-2 border-[#b90124] bg-white p-[20px] font-['PF_din_Display100'] text-[27px] leading-[35px] font-extralight tracking-[0.03em] text-black no-underline upto-1550:text-[24px] upto-768:w-[70%] upto-768:text-[15px] upto-768:leading-[20px]";

export default function CareersClient() {
  return (
    <>
      <Header
        title={"Careers"}
        subtitle={
          "Explore exciting career opportunities at TIS for educators and professionals"
        }
        headerImg="/pages/careers/career.webp"
        headerImgMobile="/pages/careers/career-mobile.webp"
      />
      <div>
        <p className={P}>
          <br />
          <br />
          Tulas International School is a futuristic institution that
          endeavours to provide a better and brighter future to the younger
          generation. We ensure a learning experience for everyone who becomes a
          part of our team, be it a student or a staff member. We aim to create
          an ambience that promotes all-inclusive development. We believe in
          nurturing the young minds towards excellence and reshaping the field
          of education. We follow a Mind, Body and Soul approach. We bring
          together the values of Gurukul system and blend them with the
          progressive system of education. We work hard to strengthen the basic
          educational concepts of the children, who will lay the foundation of
          the future. The entire team of Tulas International School perseveres
          to follow and spread the beliefs of the institution. We work towards
          setting a benchmark for boarding schools and leave no stone unturned
          in fulfil it. Join the Tulas team to serve the society for a better
          tomorrow.
          <br />
          <br />
          <br />
        </p>
        <div className="relative block h-[20px] w-full bg-[#b90124]"></div>
        <h2 className={H2}>
          Employment <span className="text-[#b90124]">Opportunities</span>
        </h2>
        <p className={`${P} text-center`}>
          To apply and become a part of the Tulas team, download and complete
          the attached personal data form and post it to: <br />
          <br />
          The Headmaster <br />
          Tulas International School Dhoolkot, P.O – Selaqui, Chakrata Road,
          Dehradun-248011 (Uttarakhand)
        </p>
        <div className="mx-auto w-1/2 text-center upto-768:mx-auto upto-768:my-4 upto-768:w-auto">
          <h2 className={H2}>
            Current <span className="text-[#b90124]">Openings</span>
          </h2>
          <a
            className={LINK}
            target="_blank"
            href={
              "https://docs.google.com/forms/d/e/1FAIpQLScv3l4HsHajZk-XUrKmgdf7ZDKp2noRUbSBffG47pjDG1bF6g/viewform"
            }
          >
            Faculty Positions
          </a>
          <a
            className={LINK}
            target="_blank"
            href={
              "https://docs.google.com/forms/d/e/1FAIpQLScv3l4HsHajZk-XUrKmgdf7ZDKp2noRUbSBffG47pjDG1bF6g/viewform"
            }
          >
            Non-Faculty Positions
          </a>
          <a
            className={LINK}
            target="_blank"
            href={
              "https://docs.google.com/forms/d/e/1FAIpQLScv3l4HsHajZk-XUrKmgdf7ZDKp2noRUbSBffG47pjDG1bF6g/viewform"
            }
          >
            Faculty - General Inquiries
          </a>
          <br />
        </div>
      </div>
    </>
  );
}
