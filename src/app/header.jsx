"use client";

// Site header: top contact bar, main navbar with hover dropdowns, the
// full-screen menu, the floating Apply Now / WhatsApp buttons, the mobile
// contact bar and the ExtraaEdge chatbot.
//
// Styled with Tailwind only. The animations live in globals.css
// (`--animate-nav-*`) and the breakpoints are `max-[769px]:` style
// variants (one pixel up, so 768px itself is included). A few class names
// (`navbar-global`, `enquire`, `phone-number`, `options-btn`,
// `form-open-btn`, `chat-btn`) carry no styles; they are kept as stable
// hooks for analytics click triggers and tests.

import { Fragment, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { IoIosArrowForward } from "react-icons/io";
import { IoAddSharp } from "react-icons/io5";
import { FaLongArrowAltLeft, FaLongArrowAltRight, FaWhatsapp } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { SiGoogleforms } from "react-icons/si";
import Image from "@/components/common/Image";
import Chatbot from "@/components/common/Chatbot";
import { useUtmParams } from "@/context/UtmContext";
import { NAV_MENU, NAV_MENU_PROMOS } from "@/lib/data/navigation";
import { CONTACT, EXTERNAL_LINKS } from "@/lib/config";

// The enquiry form (OTP + country list) only loads when someone opens it.
const FormPopup = dynamic(() => import("@/components/forms/EnquiryPopup"));

const ICONS = "/common/icons/";

// Scrollbar of the menu's link lists (thin grey, shown while hovering).
const MENU_SCROLLBAR =
  "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-[4px] [&::-webkit-scrollbar-thumb]:bg-[#888] [&::-webkit-scrollbar-track]:bg-[#f1f1f1]";

// Shared by the menu's link lists.
const MENU_LIST = `m-0 box-border flex w-full flex-col items-center overflow-y-hidden scroll-smooth hover:overflow-y-scroll max-[769px]:overflow-y-scroll ${MENU_SCROLLBAR}`;

/* ------------------------------------------------------------------ */
/* Top bar                                                             */
/* ------------------------------------------------------------------ */

function TopBar({ onEnquire }) {
  return (
    <div className="fixed top-0 z-111 box-border flex h-8 w-full items-center justify-center gap-[30px] bg-secondary max-[769px]:hidden">
      <a
        className="phone-number flex gap-[15px] font-['TT_Chocolates'] text-[1.3rem]/[1.5rem] text-black no-underline"
        href={`tel:${CONTACT.admissionPhone}`}
      >
        <FaPhone className="text-[1.2rem] text-black" />
        ADMISSIONS HELPLINE NO. {CONTACT.admissionPhone}
      </a>
      <button
        onClick={onEnquire}
        className="enquire cursor-pointer [pointer-events:all] rounded-[13px] border-none bg-black px-10 py-[0.3rem] font-['TT_Chocolates'] text-[15px] leading-[normal] font-semibold text-white not-italic"
      >
        Enquire Now
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop dropdowns                                                   */
/* ------------------------------------------------------------------ */

// Recursive: an item with its own links opens a second panel on hover.
function DropdownLinks({ links, utmParams }) {
  return (
    <div className="flex h-full w-48 flex-col items-start justify-self-center">
      {links.map((link) => (
        <div
          className="group/item relative box-border w-full px-4 py-[0.7rem] text-left hover:bg-primary hover:text-white max-[1401px]:px-[0.8rem] max-[1401px]:py-2 max-[1001px]:px-2 max-[1001px]:py-[0.3rem]"
          key={link.linkTo}
        >
          <a href={`${link.linkTo}${utmParams}`} className="text-white">
            <div className="flex items-center gap-10 font-['PF_din_Display100'] text-[1.2rem] max-[1601px]:text-[1.1rem] max-[1401px]:text-[0.9rem]">
              <p>{link.title}</p>
              {link.nestedLinks?.length > 1 && <IoIosArrowForward className="ml-auto w-fit text-white" />}
            </div>
          </a>
          {link.nestedLinks?.length > 0 && (
            <div className="absolute top-0 left-48 hidden bg-[rgba(0,0,0,0.32)] shadow-[0_4px_30px_rgba(0,0,0,0.2)] group-[:hover]/item:block">
              <DropdownLinks links={link.nestedLinks} utmParams={utmParams} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function DesktopNav({ utmParams }) {
  const [activeMenu, setActiveMenu] = useState(null);
  return (
    <div className="relative box-border flex h-full w-full items-center justify-center gap-10 max-[1401px]:gap-8 max-[1001px]:gap-6 max-[769px]:hidden max-[769px]:gap-0">
      {NAV_MENU.map((item, index) => (
        <div
          className="group/nav relative flex h-[4.5rem] w-fit cursor-default items-center justify-center"
          key={item.title}
          onMouseEnter={() => setActiveMenu(index)}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <p className="m-0 cursor-pointer p-0 text-center font-['PF_din_Display100'] text-[1.1rem]/[1.58125rem] font-semibold tracking-[0.055rem] text-white uppercase not-italic max-[1601px]:text-[1rem] max-[1501px]:text-[0.9rem] max-[1401px]:text-[0.8rem] max-[1401px]:font-thin max-[1001px]:text-[0.6rem] max-[769px]:hidden">
            {item.title}
          </p>
          <Image
            src="/common/doodles/yellow-line1.svg"
            className="absolute bottom-[0.4rem] hidden h-2 w-full group-hover/nav:block group-hover/nav:animate-nav-underline group-hover/nav:[transform:translateY(-0.2rem)]"
            alt=""
          />

          <div className="absolute top-[4.5rem] left-0 m-0 bg-[rgba(0,0,0,0.32)] p-0 shadow-[0_4px_30px_rgba(0,0,0,0.2)] backdrop-blur-[10.5px] max-[1601px]:top-16 max-[1401px]:top-14">
            {activeMenu === index && item.nestedLinks?.length > 0 && (
              <DropdownLinks links={item.nestedLinks} utmParams={utmParams} />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Full-screen menu                                                    */
/* ------------------------------------------------------------------ */

// Desktop: second column with the links of the selected section.
function MenuSectionLinks({ navlinks, onClose, utmParams }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="absolute top-0 -right-[60%] z-5 flex h-full w-[60%] flex-col items-center justify-center scroll-smooth bg-[#f8f5f0] max-[769px]:right-0 max-[769px]:h-fit max-[769px]:w-full max-[769px]:overflow-y-scroll">
      <div className="flex h-full w-full flex-col items-center justify-center">
        <button
          className="group/close absolute top-10 right-8 flex aspect-square w-12 cursor-pointer items-center justify-center rounded-full border-none bg-white max-[769px]:top-16"
          onClick={onClose}
          aria-label="Close"
        >
          <Image src="/common/icons/close.svg" className="max-h-full max-w-full group-hover/close:animate-nav-close-spin" alt="" />
        </button>
        <ul className={`${MENU_LIST} h-full justify-center p-16 max-[769px]:justify-start max-[769px]:p-0`}>
          {navlinks.map((item) => (
            <Fragment key={item.linkTo}>
              <div className="flex h-fit w-full flex-col text-left font-[Mirador800]" onClick={() => setExpanded((prev) => !prev)}>
                <a
                  href={`${item.linkTo}${utmParams}`}
                  className="group/link m-0 box-border flex min-h-[3.56rem] w-full cursor-pointer items-center justify-between border-b border-solid border-[rgba(0,0,0,0.1)] px-0 py-[0.6rem] text-left font-['PF_din_Display'] text-[1.5rem]/[2rem] font-normal text-wrap text-[#262626] no-underline hover:text-primary"
                >
                  {item.title}
                  {item.nestedLinks?.length > 0 && <IoAddSharp className="group-active/link:animate-nav-expand-spin" />}
                </a>
                {item.nestedLinks?.length > 0 && expanded && (
                  <div className="box-border flex h-fit w-full flex-col pl-16">
                    {item.nestedLinks.map((nested) => (
                      <a
                        key={nested.linkTo}
                        href={`${nested.linkTo}${utmParams}`}
                        className="cursor-default text-left font-['Exo',sans-serif] text-[1.2rem]/[3rem] font-bold text-[#262626] italic no-underline hover:text-primary"
                      >
                        -{nested.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </Fragment>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Mobile: replaces the section list with the links of the selected section.
function MobileMenuSectionLinks({ title, navlinks, onBack, utmParams }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="relative top-0 h-fit w-full bg-[#f8f6f0]">
      <div className="relative box-border h-full w-full p-4">
        <button className="z-999 flex items-center justify-center gap-6 border-none bg-transparent text-primary" onClick={onBack}>
          <FaLongArrowAltLeft className="ml-24 [transform:scale(3)]" />
          <p className="my-[0.8em] font-['PF_din_Display'] text-[1.1rem] font-medium uppercase">main menu</p>
        </button>
        <p className="my-[0.8em] ml-4 cursor-pointer text-left font-[Mirador800] text-[2.2rem]/[3rem] font-black text-primary max-[769px]:text-[1.8rem]/[2.1125rem]">
          {title}
        </p>
        <ul className={`${MENU_LIST} h-fit justify-start p-0`}>
          {navlinks.map((item) => (
            <li
              key={item.linkTo}
              className="m-0 box-border flex h-fit w-full cursor-pointer list-none flex-col items-start justify-start px-8 py-0 text-left font-[Mirador800] text-[2.25rem]/[2.875rem] font-bold text-[#262626] hover:text-primary max-[1401px]:text-[1.8rem] max-[1001px]:text-[1.5rem] max-[769px]:text-[1.25rem]"
              onClick={() => setExpanded((prev) => !prev)}
            >
              <a
                href={`${item.linkTo}${utmParams}`}
                className="flex w-full items-center justify-between font-['PF_din_Display'] text-[1.4rem] font-normal text-[#020202] no-underline"
              >
                {item.title}
                {item.nestedLinks?.length > 0 && <IoAddSharp className="mr-8" />}
              </a>
              {item.nestedLinks?.length > 0 && expanded && (
                <div className="box-border flex h-fit w-full flex-col pl-8">
                  {item.nestedLinks.map((nested) => (
                    <a
                      href={`${nested.linkTo}${utmParams}`}
                      key={nested.linkTo}
                      className="cursor-default text-left font-['PF_din_Display'] text-[1.2rem]/[3rem] font-normal text-[#262626] italic no-underline hover:text-primary"
                    >
                      -{nested.title}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PromoCard({ image, title, path, utmParams }) {
  return (
    <div className="group/promo relative h-full w-full overflow-hidden rounded-[5px] shadow-[0_0_200px_rgba(0,0,0,0.9)_inset]">
      <a href={`${path}${utmParams}`}>
        <Image
          src={image}
          className="absolute h-full w-full brightness-50 group-hover/promo:[transform:scale(1.1)] group-hover/promo:[transition:500ms_ease]"
          alt={title}
        />
        <p className="absolute bottom-4 left-4 z-0 m-0 w-[80%] p-0 text-left font-['PF_din_Display'] text-[1.5rem] font-extralight text-wrap text-white capitalize max-[769px]:bottom-2 max-[769px]:left-2 max-[769px]:text-[0.8rem]">
          {title}
        </p>
      </a>
    </div>
  );
}

// Section list + photo cards, shown when the menu button is pressed.
function SideMenu({ onNavigate, utmParams }) {
  const [sectionOpen, setSectionOpen] = useState(false);
  const [activeLink, setActiveLink] = useState();
  const activeSection = NAV_MENU[activeLink];

  const openSection = (index) => {
    setSectionOpen(true);
    setActiveLink(index);
  };

  const ITEM =
    "group/li m-0 box-border flex h-[4.4rem] w-full cursor-pointer list-none items-center justify-center px-[15%] py-4 text-left font-[Mirador800] text-[2.25rem]/[2.875rem] font-bold hover:text-primary max-[1401px]:text-[1.8rem] max-[1001px]:text-[1.5rem] max-[769px]:h-[3.4rem] max-[769px]:p-0 max-[769px]:text-[1.25rem]";

  return (
    <div className="fixed box-border flex h-screen w-screen flex-row items-center justify-center bg-[#fbfaf8] pt-[4.5rem] max-[769px]:relative max-[769px]:h-fit max-[769px]:flex-col">
      <div className="relative h-full w-1/2 bg-white max-[769px]:h-fit max-[769px]:w-full">
        {sectionOpen && (
          <div className="contents md:hidden">
            <MobileMenuSectionLinks
              title={activeSection.title}
              navlinks={activeSection.nestedLinks}
              onBack={() => setSectionOpen(false)}
              utmParams={utmParams}
            />
          </div>
        )}
        <ul className={`${MENU_LIST} h-full justify-start p-0 pt-[4.5rem] max-[769px]:pt-0 ${sectionOpen ? "max-md:hidden" : ""}`}>
          <li className={`${ITEM} text-[#262626]`}>
            <a
              href={`/${utmParams}`}
              onClick={onNavigate}
              className="flex h-full w-[78.5%] items-center justify-between font-semibold text-primary no-underline"
            >
              Home
            </a>
          </li>
          {NAV_MENU.map((item, index) => (
            <li key={item.title} className={`${ITEM} ${activeLink === index ? "bg-[#f8f5f0] text-primary" : "text-[#262626]"}`}>
              <p onClick={() => openSection(index)} className="flex h-full w-[78.5%] items-center justify-between">
                {item.title}
                <FaLongArrowAltRight className="group-hover/li:[transform:translateX(0.5rem)] group-hover/li:[transition:100ms_ease-in]" />
              </p>
            </li>
          ))}
        </ul>
        {sectionOpen && (
          <div className="contents max-md:hidden">
            <MenuSectionLinks
              navlinks={activeSection.nestedLinks}
              onClose={() => setSectionOpen(false)}
              utmParams={utmParams}
            />
          </div>
        )}
      </div>
      <div style={{ opacity: sectionOpen ? 0.3 : 1 }} className="h-full w-1/2 max-[769px]:w-full">
        <div className="flex h-[calc(100%-4.5rem)] w-full items-center justify-center overflow-hidden max-[769px]:overflow-visible max-[769px]:px-0 max-[769px]:pt-8 max-[769px]:pb-16">
          <div className="grid w-[65%] grid-cols-[1fr_1fr] grid-rows-[1fr_1fr] gap-[1.2rem] max-[769px]:w-full max-[769px]:overflow-hidden">
            {NAV_MENU_PROMOS.map((promo) => (
              <div
                className="aspect-[4/3] w-full overflow-hidden rounded-[0.5rem] shadow-[0px_0px_80px_-35px_rgba(0,0,0,0.5)] max-[769px]:mx-4 max-[769px]:h-[150px] max-[769px]:w-[90%] max-[769px]:even:ml-auto"
                key={promo.path}
              >
                <PromoCard image={promo.image} path={promo.path} title={promo.title} utmParams={utmParams} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formPopup, setFormPopup] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const utmParams = useUtmParams();

  const openForm = () => setFormPopup(true);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  // Solid navbar once the visitor scrolls past the first screen.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Chatbot />
      <div className="navbar-global fixed top-0 z-999">
        <TopBar onEnquire={openForm} />
        <nav
          className={`fixed top-8 z-111 box-border flex h-[4.5rem] w-full items-center justify-center max-[1601px]:h-16 max-[1401px]:h-14 max-[769px]:top-0 max-[769px]:h-[4.5rem] ${
            scrolled ? "bg-primary" : "md:bg-[rgba(19,19,19,0.22)]"
          }`}
        >
          {/* `contents` keeps the logo as the flex item while making it a real, crawlable link. */}
          <a href={`/${utmParams}`} className="contents" aria-label="Tulas International School home">
            <Image
              src="/common/logos/school-logo.webp"
              className="relative top-[25px] left-[10px] h-auto w-[6.1rem] max-[769px]:top-[15px] max-[769px]:left-[5px] max-[769px]:w-20"
              alt="Tulas International School logo"
            />
          </a>

          <DesktopNav utmParams={utmParams} />

          <button
            className="options-btn group/menu relative top-[17px] right-[10px] z-5 mt-4 ml-auto flex aspect-square w-[6.1rem] cursor-pointer items-center justify-center overflow-hidden rounded-full border-none bg-transparent [transform:scale(1)] [transition:scale_300ms_ease-out] hover:[transform:scale(1.1)] hover:[transition:300ms_ease-out] max-[769px]:top-[5px] max-[769px]:right-[5px] max-[769px]:w-20"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            <Image
              src={ICONS + (isMenuOpen ? "button-close-menu.webp" : "button-open-menu.webp")}
              className="max-[769px]:h-auto max-[769px]:w-full"
              alt=""
            />
            <div className="absolute z-2 flex h-auto w-10 items-center justify-center max-[769px]:w-6">
              <Image
                src={ICONS + (isMenuOpen ? "menu-close-text.webp" : "menu-text.webp")}
                className="hidden h-auto w-full group-hover/menu:block group-hover/menu:animate-nav-menu-label"
                alt=""
              />
            </div>
          </button>
        </nav>
        {isMenuOpen && (
          <div className="fixed top-0 right-0 z-110 flex h-full w-full justify-end overflow-auto bg-[rgba(0,0,0,0.5)] [transition:all_0.3s_ease-in-out]">
            <SideMenu onNavigate={toggleMenu} utmParams={utmParams} />
          </div>
        )}
        <div>
          <a
            href={`${EXTERNAL_LINKS.admissionPortal}${utmParams}`}
            className="form-open-btn fixed top-1/2 right-0 z-1000 -translate-y-1/2 cursor-pointer rounded-l-[10px] border-none bg-[#60bab1a4] pt-[50px] pr-[10px] pb-[50px] pl-[10px] text-center text-[18px] font-bold text-black no-underline [text-orientation:sideways-right] [transition:background-color_0.3s] [writing-mode:vertical-rl] max-[769px]:pt-10 max-[769px]:pr-2 max-[769px]:pb-10 max-[769px]:pl-2 max-[769px]:text-[14px]"
          >
            APPLY NOW
          </a>
        </div>
        <a
          href={CONTACT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="chat-btn fixed right-0 bottom-0 z-99 mx-[30px] my-[160px] flex h-[65px] w-[65px] translate-x-1/2 cursor-pointer rounded-full bg-[#25d366] text-center text-[40px] md:translate-x-0 max-[769px]:right-1/2 max-[769px]:z-999999 max-[769px]:m-0 max-[769px]:h-[55px] max-[769px]:w-[55px] max-[769px]:text-[35px]"
        >
          <FaWhatsapp className="m-auto self-center text-white" />
        </a>
        {/* Mobile-only sticky bar (hidden from md up). */}
        <div className="fixed bottom-0 z-99999 flex h-fit w-full bg-secondary font-['TT_Chocolates'] md:hidden">
          <button onClick={openForm} className="flex h-12 w-full items-center justify-center gap-2 text-black">
            <SiGoogleforms />
            Enquire Now
          </button>
          <a
            className="flex h-12 w-full items-center justify-center gap-2 text-black"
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
