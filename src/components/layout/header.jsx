"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/common/Button";
import { Text } from "@/components/common/Text";
import { useUtmParams } from "@/context/UtmContext";

/* ---------------------------------- data ---------------------------------- */

const NAV = [
  {
    label: "About TIS",
    href: "#welcome",
    links: [
      ["Welcome to TIS", "#welcome"],
      ["Our History", "/about-tis/our-history/"],
      ["Vision & Mission", "/about-tis/vision-mission/"],
      ["School Leadership", "/about-tis/about-management/"],
      ["Awards & Achievements", "#awards"],
    ],
  },
  {
    label: "Academics",
    href: "#difference",
    links: [
      ["CBSE Curriculum", "/academics/affilation/"],
      ["Learning & Pedagogy", "/academics/pedagogy/"],
      ["Streams Offered", "/academics/affilation/"],
      ["Career Counselling", "/academics/career-counselling/"],
      ["Innovation Lab", "/awadh-tinkering-lab/"],
      ["School Publications", "/academics/publications/"],
    ],
  },
  {
    label: "Boarding Life",
    href: "#day",
    links: [
      ["A Day at TIS", "#day"],
      ["Pastoral Care", "/boarding-life/pastoral-care/"],
      ["House System", "/boarding-life/our-house-system/"],
      ["Food & Nutrition", "/boarding-life/food-and-nutrition/"],
      ["Facilities & Medical Care", "/boarding-life/facilities/"],
    ],
  },
  {
    label: "Beyond Academics",
    href: "#sports",
    links: [
      ["Sports at TIS", "#sports"],
      ["Clubs & Societies", "/beyond-academics/clubs-and-societies/"],
      ["Arts & Celebrations", "/events/celebrations/"],
      ["Global Opportunities", "#global"],
      ["Student Guidance", "/academics/raasta-students-counselling/"],
    ],
  },
  {
    label: "Events",
    href: "#campus",
    links: [
      ["School Events", "#campus"],
      ["Founder’s Day", "/events/founders-day/"],
      ["Confluence", "/events/confluence/"],
      ["Distinguished Guests", "#guests"],
      ["School Film", "#film"],
    ],
  },
  {
    label: "Admissions",
    href: "#enquire",
    links: [
      ["Admission Procedure", "/admission-procedure/?p=33804"],
      ["Fees & Structure", "/admission-procedure/fee-structure/"],
      ["Scholarships", "https://admission.tis.edu.in/"],
      ["Enquire About a Virtual Tour", "#tour"],
      ["Campus Visit & Enquiry", "#enquire"],
      ["Pay Fees Online", "https://tis.fedena.com/"],
    ],
  },
  {
    label: "More",
    href: "#footer",
    links: [
      ["Mandatory Disclosure", "/cbse-documents/"],
      ["Alumni Network", "https://alumni.tis.edu.in/"],
      ["School Blog", "/blog/"],
      ["Newsletter", "/newsletter/"],
      ["Careers", "/careers/"],
      ["Parent Testimonials", "#voices"],
      ["Contact", "/contact-us/"],
    ],
  },
];

/* Cards in the full-screen menu */
const CARDS = [{ label: "Home", href: "#top" }, ...NAV];

const LOGO = "/home-new/logos/tis-logo-white.webp";
const LOGO_ON_LIGHT = "/home-new/logos/tis-logo-on-light.webp";

/* Pages with no banner behind the header: it uses its light style there */
const LIGHT_PAGES = /^\/(disclaimer|admission-thank-you)\/?$/;

/* "#section" links point at the homepage; internal links keep the visitor's UTM query */
const useHref = () => {
  const isHome = usePathname() === "/";
  const utm = useUtmParams();
  return (href) => {
    if (href.startsWith("#")) return isHome ? href : `/${utm}${href}`;
    if (!href.startsWith("/") || !utm) return href;
    return href + (href.includes("?") ? utm.replace("?", "&") : utm);
  };
};

/* ------------------------------- menu ribbon ------------------------------ */

const Menu = ({ open, setOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("About TIS");
  const toHref = useHref();
  const ribbon = useRef(null);
  const panel = useRef(null);
  const current = CARDS.find((card) => card.label === section);

  /* Show the ribbon once the header has left the screen; on phones keep it under the red strip */
  useEffect(() => {
    const sync = () => {
      const anchor = document.querySelector("[data-hn-menu-button]");
      const bottom = anchor?.getClientRects().length
        ? window.scrollY + anchor.getBoundingClientRect().bottom
        : 120;
      setScrolled(window.scrollY > Math.max(24, bottom + 2));

      const el = ribbon.current;
      if (!el) return;
      if (window.matchMedia("(width < 48rem)").matches) {
        const notice =
          document.querySelector("[data-hn-top]")?.getBoundingClientRect()
            .bottom || 0;
        el.style.top = `${open ? 0 : Math.max(0, notice)}px`;
      } else {
        el.style.removeProperty("top");
      }
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [open]);

  /* Scroll lock, Escape and focus trap while the menu is open */
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() =>
      panel.current
        ?.querySelector("[data-hn-card]")
        ?.focus({ preventScroll: true }),
    );

    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        ribbon.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;
      const items = [
        ...panel.current.querySelectorAll("a[href], button:not([disabled])"),
      ];
      const first = items[0];
      const last = items[items.length - 1];
      const outside = !panel.current.contains(document.activeElement);
      if (event.shiftKey && (outside || document.activeElement === first)) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (outside || document.activeElement === last)
      ) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, setOpen]);

  return (
    <>
      <Button
        ref={ribbon}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mob"
        className={`group fixed! right-[3.2%] top-0 z-95 flex! justify-start! hover:opacity-100 h-57.5 w-21 cursor-pointer flex-col items-center gap-3.75! bg-primary pt-16.5 text-paper shadow-[0_16px_38px_rgba(112,5,30,0.35)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)] [transition:opacity_.22s_ease,translate_.46s_cubic-bezier(.22,1,.36,1),background-color_.25s_ease] hover:bg-dark-red motion-reduce:transition-none max-lg:h-44.5 max-lg:pt-11 max-md:right-2.25 max-md:h-36 max-md:w-17.5 max-md:gap-2.75! max-md:pt-5 max-md:visible max-md:pointer-events-auto max-md:top-6.5 max-md:translate-y-0 max-md:opacity-100 ${
          open
            ? "md:-translate-y-8.5 md:hover:-translate-y-7.25"
            : scrolled
              ? "lg:hidden! md:hover:translate-y-1.5 max-md:h-18! max-md:pt-2!"
              : "lg:hidden! md:pointer-events-none md:invisible md:translate-y-[-105%] md:opacity-0"
        }`}
      >
        <span className="font-serif text-lg leading-[1.1] tracking-wider max-md:text-sm">
          {open ? "Close" : "Menu"}
        </span>
        <span
          className="grid w-11 gap-2.25 max-md:w-8.75 max-md:gap-1.5"
          aria-hidden="true"
        >
          <i className="block h-[1.5px] bg-paper" />
          <i className="block h-[1.5px] bg-paper transition-transform duration-300 group-hover:scale-x-[0.7]" />
          <i className="block h-[1.5px] bg-paper" />
        </span>
      </Button>

      <nav
        id="mob"
        ref={panel}
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
        onClick={(event) => event.target.closest("a") && setOpen(false)}
        className={`fixed inset-0 z-90 flex h-svh flex-col overflow-hidden overscroll-contain bg-paper bg-[radial-gradient(circle_at_8%_12%,rgba(215,189,124,.12),transparent_27%),radial-gradient(circle_at_92%_86%,rgba(169,8,45,.045),transparent_30%)] text-ink [transition:opacity_.4s_cubic-bezier(.22,1,.36,1),visibility_.4s] motion-reduce:transition-none ${
          open
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        <div className="mx-auto flex w-[min(1460px,91vw)] flex-none items-end justify-between gap-6 border-b border-[rgba(169,8,45,.18)] pb-5 pr-33.75 pt-20 max-xl:pr-29.5 max-md:w-[calc(100%-36px)] max-md:max-w-130 max-md:pb-2 max-md:pr-20.5 max-md:pt-5">
          <div className="flex flex-none items-center gap-5 md:max-lg:flex-col md:max-lg:items-start max-md:gap-2.75">
            <img
              src={LOGO_ON_LIGHT}
              alt="Tulas International School logo"
              className="aspect-square h-auto w-20 object-contain max-md:w-12"
            />
            <Text
              as="h2"
              variant="R44_52"
              className="uppercase tracking-[.015em]! text-primary!"
            >
              Menu
            </Text>
          </div>
        </div>

        <div className="mx-auto flex min-h-0 w-[min(1460px,91vw)] flex-1 flex-col gap-6.5 overflow-y-auto overflow-x-hidden overscroll-contain pb-7.5 pt-7.5 [scrollbar-color:#d7bd7c_transparent] [scrollbar-width:thin] max-md:w-[calc(100%-36px)] max-md:max-w-130 max-md:gap-2.25 max-md:pb-[calc(76px+env(safe-area-inset-bottom,0px))] max-md:pt-2">
          <div
            className="grid w-full flex-none grid-cols-4 gap-3.25 max-lg:grid-cols-3 max-md:grid-cols-2 max-md:gap-1.75"
            role="group"
            aria-label="Main menu categories"
          >
            {CARDS.map((card) => {
              const active = card.links && card.label === section;
              const Card = card.links ? "button" : "a";
              return (
                <Card
                  key={card.label}
                  data-hn-card
                  {...(card.links
                    ? {
                        type: "button",
                        "aria-pressed": Boolean(active),
                        "aria-controls": "mobSecondaryLinks",
                        onClick: () => setSection(card.label),
                      }
                    : { href: toHref(card.href) })}
                  className={`group relative isolate flex aspect-[1.72/1] w-full min-w-0 cursor-pointer items-end justify-between gap-2.5 overflow-hidden border px-3.5 py-3.75 text-left text-[15.5px] font-semibold uppercase leading-[1.35] tracking-[.055em] text-paper transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-gold focus-visible:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary motion-reduce:transition-none max-xl:aspect-[1.55/1] max-lg:aspect-[1.45/1] max-lg:p-3 max-md:aspect-[2.2/1] max-md:min-h-17.5 max-md:px-2.25 max-md:py-2 max-md:text-[13.5px] max-md:tracking-[.035em] ${
                    active
                      ? "-translate-y-0.5 border-gold bg-dark-red shadow-[0_13px_30px_rgba(112,5,30,.16),inset_0_0_0_1px_var(--color-gold)]"
                      : "border-primary/20 bg-linear-to-b from-dark-red to-[#2e0913] shadow-[0_9px_24px_rgba(32,33,30,.075)]"
                  }`}
                >
                  <span className="min-w-0 max-w-[calc(100%-32px)] [text-shadow:0_1px_8px_rgba(0,0,0,.22)]">
                    {card.label}
                  </span>
                  {card.links && (
                    <span
                      aria-hidden="true"
                      className="grid size-6.75 flex-none place-items-center rounded-full border border-paper/65 max-md:size-5.75"
                    >
                      <span
                        className={`block size-1.75 border-b-[1.6px] border-r-[1.6px] border-current transition-[rotate] duration-200 ${active ? "rotate-45" : "-rotate-45"}`}
                      />
                    </span>
                  )}
                </Card>
              );
            })}
          </div>

          <section
            className="min-w-0 flex-none pb-2 pt-6.5 max-md:pb-1.5 max-md:pt-3"
            aria-labelledby="mobSecondaryTitle"
            aria-live="polite"
          >
            <div className="border-b border-[rgba(32,33,30,.12)] pb-2 max-md:pb-1.25">
              <Text
                as="h3"
                variant="R28_34"
                id="mobSecondaryTitle"
                className="uppercase text-primary!"
              >
                {current.label}
              </Text>
            </div>
            <ul
              id="mobSecondaryLinks"
              className="mt-2 grid grid-cols-3 gap-x-8 max-xl:grid-cols-2 max-md:mt-1.25 max-md:grid-cols-1"
            >
              {current.links.map(([label, href]) => (
                <li
                  key={label}
                  className="relative min-w-0 border-b border-[rgba(32,33,30,.085)] pl-4.75 before:absolute before:left-px before:top-1/2 before:-translate-y-1/2 before:text-[15px] before:leading-none before:text-primary before:content-['•'] max-md:pl-4.25"
                >
                  <a
                    href={toHref(href)}
                    className="inline-flex min-h-12.25 w-fit max-w-full flex-wrap items-baseline py-3.25 text-[15.5px] font-semibold leading-[1.45] transition-colors hover:text-primary focus-visible:text-primary max-md:min-h-11 max-md:py-2.5 max-md:text-[13.5px]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </nav>
    </>
  );
};

/* --------------------------------- top bar -------------------------------- */

const TopBar = () => (
  <div
    data-hn-top
    className="absolute inset-x-0 top-0 z-60 flex h-10.5 items-center justify-center gap-4.5 bg-primary text-sm font-semibold text-paper max-md:h-13 max-md:flex-col max-md:gap-0.5 max-md:text-xs"
  >
    <span>
      Admissions Helpline: <a href="tel:+919837983791">+91-9837983791</a>
    </span>
    <a
      href="tel:+919837983791"
      className="text-gold underline underline-offset-3"
    >
      Speak to admissions
    </a>
  </div>
);

/* --------------------------------- header --------------------------------- */

const NavBar = ({ openMenu }) => {
  const [stuck, setStuck] = useState(false);
  const toHref = useHref();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const onLight = LIGHT_PAGES.test(pathname);

  /* On desktop the header turns white and stays on top once the page scrolls */
  useEffect(() => {
    const sync = () => setStuck(window.scrollY > 56);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  return (
    <header
      className={`absolute inset-x-0 top-10.5 z-50 max-md:top-13 ${onLight ? "bg-paper text-ink" : "text-white"} ${
        stuck
          ? "lg:fixed lg:top-0 lg:bg-paper/97 lg:text-ink lg:shadow-[0_9px_30px_rgba(32,33,30,.11)]"
          : ""
      } ${
        /* Banner photos can be light, so shade the bar behind the white text */
        isHome || onLight
          ? ""
          : `bg-linear-to-b from-black/70 via-black/50 to-transparent ${stuck ? "lg:bg-none" : ""}`
      }`}
    >
      <div
        className={`relative mx-auto flex w-[94%] items-center justify-end gap-9 max-xl:gap-5 ${stuck || onLight ? "h-23.5" : "h-31.5"}`}
      >
        <a
          href={toHref("#top")}
          aria-label="Tulas International School, home"
          className="absolute left-0 top-3.5 max-md:top-1.5"
        >
          <img
            src={onLight ? LOGO_ON_LIGHT : LOGO}
            alt="Tulas International School logo"
            className={
              onLight
                ? "-mt-2 size-20.5 max-md:mt-0"
                : `h-43 w-auto max-xl:h-37.5 max-lg:h-31 ${stuck ? "lg:hidden" : ""}`
            }
          />
          {stuck && !onLight && (
            <img
              src={LOGO_ON_LIGHT}
              alt=""
              className="-mt-2 size-20.5 max-lg:hidden"
            />
          )}
        </a>

        <nav
          aria-label="Primary"
          className="flex gap-3.5 whitespace-nowrap font-serif text-[16.5px] tracking-[.03em] max-xl:gap-3 max-xl:text-sm max-lg:hidden"
        >
          {NAV.map((item, index) => (
            <div key={item.label} className="group relative">
              <a
                href={toHref(item.href)}
                className="relative inline-block py-1.25 pr-1.5 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold after:transition-[width] after:duration-300 hover:text-gold hover:after:w-full"
              >
                {item.label}
                <i
                  aria-hidden="true"
                  className="absolute -right-1 top-3 border-[3px] border-transparent border-t-current"
                />
              </a>
              <ul
                className={`invisible absolute top-full z-75 min-w-59 translate-y-2 border-t-2 border-primary bg-paper py-2.25 text-ink opacity-0 shadow-[0_18px_40px_rgba(32,33,30,.18)] transition-all duration-250 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-[:hover]:visible group-[:hover]:translate-y-0 group-[:hover]:opacity-100 ${
                  index >= NAV.length - 2 ? "right-0" : "-left-4"
                }`}
              >
                {item.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={toHref(href)}
                      className="block px-4 py-2.25 font-sans text-xs tracking-normal hover:bg-cream hover:text-primary"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <a
          href={toHref("#enquire")}
          className="bg-primary px-5 py-3.5 text-[11px] font-semibold uppercase leading-none tracking-wider text-paper transition-colors hover:bg-dark-red max-lg:hidden"
        >
          Enquire Now
        </a>

        <HeaderMenuButton onClick={openMenu} />
      </div>
    </header>
  );
};

/* Tablet only: opens the same menu as the ribbon */
const HeaderMenuButton = ({ onClick }) => {
  return (
    <button
      data-hn-menu-button
      type="button"
      aria-label="Open menu"
      aria-controls="mob"
      onClick={onClick}
      className="absolute right-2.5 top-4.75 z-55 hidden min-w-20.5 cursor-pointer flex-col items-center justify-center gap-2.25 border border-white/70 bg-[rgba(112,5,30,.52)] px-3 py-2.5 font-serif text-[13px] leading-[1.1] text-white md:max-lg:flex"
    >
      <span>Menu</span>
      <span className="grid w-6.75 gap-1.25" aria-hidden="true">
        <i className="block h-[1.5px] bg-current" />
        <i className="block h-[1.5px] bg-current" />
        <i className="block h-[1.5px] bg-current" />
      </span>
    </button>
  );
};

/* Top bar, navbar and the full-screen menu they open */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Menu open={menuOpen} setOpen={setMenuOpen} />
      <TopBar />
      <NavBar openMenu={() => setMenuOpen(true)} />
    </>
  );
}
