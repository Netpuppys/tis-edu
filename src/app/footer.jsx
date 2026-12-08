"use client";

import { TbDeviceLandlinePhone } from "react-icons/tb";
import Image from "@/components/common/Image";
import FooterLinks from "@/components/layout/FooterLinks";
import BottomBar from "@/components/layout/BottomBar";
import Copyright from "@/components/layout/Copyright";
import { useMobile } from "@/context/MobileContext";
import { useUtmParams } from "@/context/UtmContext";
import { CONTACT, EXTERNAL_LINKS, SITE_NAME, SOCIAL_LINKS } from "@/lib/config";
import { FOOTER_LINKS, isPdfLink } from "@/lib/data/navigation";
import "@/styles/layout/footer.css";

const MOBILE_SOCIAL_ORDER = ["facebook", "instagram", "twitter", "youtube", "linkedin"];
const whiteLink = { textDecoration: "none", color: "#fff" };
const [LANDLINE_1, LANDLINE_2] = CONTACT.landlines;

function FooterButtons({ utmParams }) {
  return (
    <div className="three-buttons">
      <a target="_blank" href={EXTERNAL_LINKS.virtualTour} className="button">
        Virtual Tour
      </a>
      <a href={`/admission-procedure/${utmParams}`} className="button">
        Apply Now
      </a>
      <a target="_blank" rel="noopener noreferrer" href={EXTERNAL_LINKS.fedena} className="button">
        Fedena Login
      </a>
    </div>
  );
}

function DesktopFooter({ utmParams }) {
  return (
    <>
      <iframe
        className="map-footer rounded-xl"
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

      <div className="hero">
        <Image src="/common/logos/footer-logo.webp" className="logo" alt={`${SITE_NAME} logo`} />
        <p className="address">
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

      <div className="linkTo-list">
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
      <div className="header">
        <a href={`/${utmParams}`}>
          <Image src="/common/logos/footer-logo-mobile.webp" className="logo" alt={`${SITE_NAME} logo`} />
        </a>

        <div className="right">
          <div className="info-div">
            <Image src="/common/icons/marker.svg" className="icon" alt="" />
            <p className="text">
              {SITE_NAME} Dhoolkot, P.O – Selaqui, Chakrata Road, Dehradun-248011 (Uttarakhand)
            </p>
          </div>

          <div className="info-div">
            <TbDeviceLandlinePhone className="icon text-white" />
            <p className="text">
              <a style={whiteLink} href={`tel:${LANDLINE_1}`}>
                Landline No. {LANDLINE_1}
              </a>
              {", "}
              <a style={whiteLink} href={`tel:${LANDLINE_2}`}>
                {LANDLINE_2}
              </a>
            </p>
          </div>

          <div className="info-div">
            <Image src="/common/icons/phone.svg" className="icon" alt="" />
            <p className="text">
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

      <div className="all-links">
        <div className="mobile-links">
          {FOOTER_LINKS.map((item) => {
            const pdf = isPdfLink(item.linkTo);
            return (
              <a
                className="link"
                key={item.linkTo}
                href={pdf ? item.linkTo : `${item.linkTo}${utmParams}`}
                target={pdf ? "_blank" : "_self"}
              >
                <p className="links">{item.linkName}</p>
              </a>
            );
          })}
        </div>

        <div className="social-links">
          {MOBILE_SOCIAL_ORDER.map((key) => (
            <a className="link" key={key} target="_blank" rel="noopener noreferrer" href={SOCIAL_LINKS[key].href}>
              <Image src={SOCIAL_LINKS[key].icon} className="icon" alt={key} />
              <p className="title">{SOCIAL_LINKS[key].label}</p>
            </a>
          ))}
        </div>
      </div>

      <div className="bottom-bar">
        <Copyright />
      </div>
    </>
  );
}

export default function Footer() {
  const { isMobile } = useMobile();
  const utmParams = useUtmParams();

  return (
    <footer className="footer-container">
      {isMobile ? <MobileFooter utmParams={utmParams} /> : <DesktopFooter utmParams={utmParams} />}
    </footer>
  );
}
