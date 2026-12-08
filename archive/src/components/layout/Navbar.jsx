"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { IoIosArrowForward } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { SiGoogleforms } from "react-icons/si";
import Image from "@/components/common/Image";
import Chatbot from "@/components/common/Chatbot";
import NavMenu from "@/components/layout/NavMenu";
import { useUtmParams } from "@/context/UtmContext";
import { NAV_MENU } from "@/lib/data/navigation";
import { CONTACT, EXTERNAL_LINKS } from "@/lib/config";
import "@/styles/layout/navbar.css";

// The enquiry form (OTP + country list) only loads when someone opens it.
const FormPopup = dynamic(() => import("@/components/forms/EnquiryPopup"));

const ICONS = "/common/icons/";

function NestedLinks({ links, utmParams }) {
  return (
    <div className="dropdown">
      {links.map((link) => (
        <div className="listed-item" key={link.linkTo}>
          <a href={`${link.linkTo}${utmParams}`} style={{ color: "#fff" }}>
            <div className="title-arrow">
              <p className="nested-link-title">{link.title}</p>
              {link.nestedLinks?.length > 1 && <IoIosArrowForward className="nav-arrows" />}
            </div>
          </a>
          {link.nestedLinks?.length > 0 && (
            <div className="super-nested-links">
              <NestedLinks links={link.nestedLinks} utmParams={utmParams} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [isNavMenuVisible, setIsNavMenuVisible] = useState(false);
  const [formPopup, setFormPopup] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const utmParams = useUtmParams();

  const openForm = () => setFormPopup(true);
  const toggleNavMenu = () => setIsNavMenuVisible((prev) => !prev);

  // Solid navbar once the visitor scrolls past the first screen.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Chatbot />
      <div className="navbar-global">
        <div className="top-bar">
          <a className="phone-number" href={`tel:${CONTACT.admissionPhone}`}>
            <FaPhone className="phone-icon" />
            ADMISSIONS HELPLINE NO. {CONTACT.admissionPhone}
          </a>
          <button onClick={openForm} className="enquire">
            Enquire Now
          </button>
        </div>
        <nav
          className={`navbar-main-div-global  ${
            scrolled ? "bg-[#b90124]" : "md:bg-[rgba(19,19,19,0.22)]"
          }`}
        >
          {/* `contents` keeps the logo as the flex item while making it a real, crawlable link. */}
          <a href={`/${utmParams}`} className="contents" aria-label="Tulas International School home">
            <Image
              src="/common/logos/school-logo.png"
              className="second-nav-logo"
              alt="Tulas International School logo"
            />
          </a>

          <div className="navbar-list-main">
            {NAV_MENU.map((item, index) => (
              <div
                className="main-listed-item"
                key={item.title}
                onMouseEnter={() => setActiveMenu(index)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <p className="title">{item.title}</p>
                <Image src="/common/doodles/yellow-line1.svg" className="yellow-line" alt="" />

                <div className="dropdown-container">
                  {activeMenu === index && item.nestedLinks?.length > 0 && (
                    <NestedLinks links={item.nestedLinks} utmParams={utmParams} />
                  )}
                </div>
              </div>
            ))}
          </div>

          <button className="options-btn" onClick={toggleNavMenu} aria-label={isNavMenuVisible ? "Close menu" : "Open menu"}>
            <Image
              src={ICONS + (isNavMenuVisible ? "button-close-menu.png" : "button-open-menu.png")}
              className="options"
              alt=""
            />
            <div className="menu-icon-div">
              <Image
                src={ICONS + (isNavMenuVisible ? "menu-close-text.png" : "menu-text.png")}
                className="menu-icon"
                alt=""
              />
            </div>
          </button>
        </nav>
        {isNavMenuVisible && (
          <div className="sidebar-container">
            <NavMenu handleMenuBtn={toggleNavMenu} />
          </div>
        )}
        <div className="form-btn-container">
          <a href={`${EXTERNAL_LINKS.admissionPortal}${utmParams}`} className="form-open-btn">
            APPLY NOW
          </a>
        </div>
        <a
          href={CONTACT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="chat-btn translate-x-1/2 md:translate-x-0"
          style={{
            borderRadius: "50%",
            backgroundColor: "#25d366",
            display: "flex",
            textAlign: "center",
            cursor: "pointer",
          }}
        >
          <FaWhatsapp style={{ color: "#fff", alignSelf: "center", margin: "auto" }} />
        </a>
        {/* Mobile-only sticky bar (hidden from md up via CSS). */}
        <div
          style={{ fontFamily: "TT Chocolates" }}
          className="fixed md:hidden bg-[#60BAB1] flex w-full h-fit z-99999 bottom-0"
        >
          <button onClick={openForm} className="flex justify-center gap-2 h-12 items-center text-black w-full">
            <SiGoogleforms />
            Enquire Now
          </button>
          <a
            className="flex justify-center gap-2 h-12 items-center text-black w-full"
            href={`tel:${CONTACT.admissionPhone}`}
          >
            <FaPhone />
            {CONTACT.admissionPhone}
          </a>
        </div>
      </div>
      {formPopup && <FormPopup formPopup={formPopup} setFormPopup={setFormPopup} />}
    </>
  );
}
