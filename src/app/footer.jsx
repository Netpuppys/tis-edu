"use client";

import { TbDeviceLandlinePhone } from "react-icons/tb";
import Image from "@/components/common/Image";
import FooterLinks from "@/components/layout/FooterLinks";
import BottomBar, { BOTTOM_BAR } from "@/components/layout/BottomBar";
import Copyright from "@/components/layout/Copyright";
import { usePathname } from "next/navigation";
import { useUtmParams } from "@/context/UtmContext";
import { CONTACT, EXTERNAL_LINKS, SITE_NAME, SOCIAL_LINKS } from "@/lib/config";
import { FOOTER_LINKS, isPdfLink } from "@/lib/data/navigation";

const MOBILE_SOCIAL_ORDER = ["facebook", "instagram", "twitter", "youtube", "linkedin"];
const whiteLink = { textDecoration: "none", color: "#fff" };

// Footer buttons: white on desktop; at <=768px three in a row, light grey.
const FOOTER_BUTTON =
  "flex ml-[30%] mb-4 w-[180px] cursor-pointer self-center justify-center rounded-[5px] bg-white p-2 text-center font-['TT_Chocolates'] text-[25px] font-semibold text-[#b90124] transition-all duration-300 ease-[ease] hover:text-[#505050] "
  + "max-[769px]:mb-0 max-[769px]:ml-auto max-[769px]:block max-[769px]:w-[calc(33%-15px)] max-[769px]:bg-[#efefefd8] max-[769px]:p-[0.2rem] max-[769px]:font-['PF_din_Display'] max-[769px]:text-[15px] max-[769px]:hover:text-[#b90124]";
// Mobile footer link and social labels.
const MOBILE_LINK_TEXT = "text-[0.875rem] leading-[1.5625rem] font-bold not-italic text-white capitalize";
const [LANDLINE_1, LANDLINE_2] = CONTACT.landlines;

function FooterButtons({ utmParams }) {
  return (
    <div className="max-[769px]:mx-auto max-[769px]:my-4 max-[769px]:flex max-[769px]:w-full max-[769px]:flex-wrap max-[769px]:justify-between max-[769px]:gap-[15px]">
      <a target="_blank" href={EXTERNAL_LINKS.virtualTour} className={FOOTER_BUTTON}>
        Virtual Tour
      </a>
      <a href={`/admission-procedure/${utmParams}`} className={FOOTER_BUTTON}>
        Apply Now
      </a>
      <a target="_blank" rel="noopener noreferrer" href={EXTERNAL_LINKS.fedena} className={FOOTER_BUTTON}>
        Fedena Login
      </a>
    </div>
  );
}

function DesktopFooter({ utmParams }) {
  return (
    <>
      <iframe
        className="rounded-xl"
        style={{
          display: "flex",
          flexDirection: "row",
          width: "20%",
          height: "350px",
          marginLeft: "-10%",
          marginRight: "2%",
        }}
        src={CONTACT.mapEmbedUrl}
        loading="lazy"
        aria-label="Dhoolkot, P.O - Selaqui, Chakrata Road Dehradun, Uttarakhand India"
        title="Map of Dhoolkot, P.O - Selaqui, Chakrata Road Dehradun, Uttarakhand India"
      ></iframe>

      <div className="flex h-full w-[calc(30%-3rem)] flex-col items-start justify-center gap-10 border-b-2 border-b-white">
        <Image src="/common/logos/footer-logo.webp" alt={`${SITE_NAME} logo`} />
        <p className="font-['TT_Chocolates'] text-[1rem] leading-[1.7rem] font-normal not-italic text-white">
          {SITE_NAME}
          <br />
          <a style={whiteLink} href={CONTACT.mapUrl}>
            Dhoolkot, P.O – Selaqui, Chakrata Road,
            <br />
            Dehradun-248011 (Uttarakhand)
          </a>
          <br />
          <a style={whiteLink} href={`tel:${LANDLINE_1}`}>
            Landline No. {LANDLINE_1}
          </a>
          {", "}
          <a style={whiteLink} href={`tel:${LANDLINE_2}`}>
            {LANDLINE_2}
          </a>
          <br />
          <a style={whiteLink} href={`tel:${CONTACT.admissionPhone}`}>
            Admission Helpline No. {CONTACT.admissionPhone}
          </a>
          <br />
          <a style={whiteLink} href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
        </p>
      </div>

      <div>
        <FooterLinks links={FOOTER_LINKS} />
      </div>

      <FooterButtons utmParams={utmParams} />

      <BottomBar />
    </>
  );
}

function MobileFooter({ utmParams }) {
  return (
    <>
      <div className="flex h-fit w-full flex-row items-start justify-start gap-[1.2rem] border-b border-b-white pb-8">
        <a href={`/${utmParams}`}>
          <Image src="/common/logos/footer-logo-mobile.webp" alt={`${SITE_NAME} logo`} />
        </a>

        <div className="flex h-full w-[60%] flex-col items-center justify-center gap-[0.6rem]">
          <div className="m-0 flex w-full flex-row items-start justify-start gap-[0.7rem] p-0">
            <Image src="/common/icons/marker.svg" className="mt-[0.3rem] h-4 w-4" alt="" />
            <p className="m-0 p-0 text-[0.8rem] leading-[1.4rem] font-light not-italic text-white">
              {SITE_NAME} Dhoolkot, P.O – Selaqui, Chakrata Road, Dehradun-248011 (Uttarakhand)
            </p>
          </div>

          <div className="m-0 flex w-full flex-row items-start justify-start gap-[0.7rem] p-0">
            <TbDeviceLandlinePhone className="mt-[0.3rem] h-4 w-4 text-white" />
            <p className="m-0 p-0 text-[0.8rem] leading-[1.4rem] font-light not-italic text-white">
              <a style={whiteLink} href={`tel:${LANDLINE_1}`}>
                Landline No. {LANDLINE_1}
              </a>
              {", "}
              <a style={whiteLink} href={`tel:${LANDLINE_2}`}>
                {LANDLINE_2}
              </a>
            </p>
          </div>

          <div className="m-0 flex w-full flex-row items-start justify-start gap-[0.7rem] p-0">
            <Image src="/common/icons/phone.svg" className="mt-[0.3rem] h-4 w-4" alt="" />
            <p className="m-0 p-0 text-[0.8rem] leading-[1.4rem] font-light not-italic text-white">
              <a style={whiteLink} href="tel:+919837983791">
                Admission Helpline No. (+91) 9837983791
              </a>
              <br />
              <a style={whiteLink} href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </p>
          </div>
        </div>
      </div>

      <FooterButtons utmParams={utmParams} />

      <div className="flex w-full flex-row">
        <div className="w-1/2 flex-row items-start justify-start gap-[1.6rem]">
          {FOOTER_LINKS.map((item) => {
            const pdf = isPdfLink(item.linkTo);
            return (
              <a
                className="no-underline"
                key={item.linkTo}
                href={pdf ? item.linkTo : `${item.linkTo}${utmParams}`}
                target={pdf ? "_blank" : "_self"}
              >
                <p className={`mt-[0.8em] ${MOBILE_LINK_TEXT}`}>{item.linkName}</p>
              </a>
            );
          })}
        </div>

        <div className="w-1/2 flex-row items-start justify-start gap-[1.6rem]">
          {MOBILE_SOCIAL_ORDER.map((key) => (
            <a className="flex w-full flex-row items-center justify-start gap-[0.6rem] no-underline" key={key} target="_blank" rel="noopener noreferrer" href={SOCIAL_LINKS[key].href}>
              <Image src={SOCIAL_LINKS[key].icon} alt={key} />
              <p className={`my-[0.8em] ${MOBILE_LINK_TEXT}`}>{SOCIAL_LINKS[key].label}</p>
            </a>
          ))}
        </div>
      </div>

      <div className={BOTTOM_BAR}>
        <Copyright />
      </div>
    </>
  );
}

export default function Footer() {
  const utmParams = useUtmParams();

  // The homepage has its own footer (see (pages)/home.jsx).
  if (usePathname() === "/") return null;

  return (
    <footer className="z-999 box-border flex h-full w-full flex-row flex-wrap items-center justify-center gap-16 p-12 [background:linear-gradient(0deg,rgba(185,0,36,0.56)_0%,rgba(185,0,36,0.56)_100%),linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),url(/common/backgrounds/school-top-view.webp)_lightgray_50%_/_cover_no-repeat] max-[769px]:h-fit max-[769px]:flex-col max-[769px]:gap-[0.6rem] max-[769px]:border-t max-[769px]:border-b-12 max-[769px]:border-t-[#a41e34] max-[769px]:border-b-[#a41e34] max-[769px]:px-5 max-[769px]:py-12">
      <div className="contents max-md:hidden">
        <DesktopFooter utmParams={utmParams} />
      </div>
      <div className="contents md:hidden">
        <MobileFooter utmParams={utmParams} />
      </div>
    </footer>
  );
}
