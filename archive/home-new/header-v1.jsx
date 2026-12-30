"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/common/Button";
import { Text } from "@/components/common/Text";

/* ---------------------------------- data ---------------------------------- */

const NAV = [
  {
    label: "About TIS",
    href: "#welcome",
    links: [
      ["Our History", "/about-tis/our-history/"],
      ["Why Choose Us?", "/about-tis/why-choose-us/"],
      ["Vision & Mission", "/about-tis/vision-mission/"],
      ["Awards & Achievements", "/about-tis/awards-achievements/"],
      ["Headmaster's Profile", "/about-tis/about-management/"],
      ["Our Management", "/about-tis/about-management/"],
      ["Virtual Tour", "#tour"],
    ],
  },
  {
    label: "Academics",
    href: "#difference",
    links: [
      ["Pedagogy", "/academics/pedagogy/"],
      ["Curriculum", "/academics/affilation/"],
      ["Streams Offered", "/academics/affilation/"],
      ["International Tie-Ups", "#global"],
      ["Publications", "/academics/publications/"],
      ["Digital Workstations", "/digital-workstations/"],
      ["Awadh Tinkering Lab", "/awadh-tinkering-lab/"],
    ],
  },
  {
    label: "Boarding Life",
    href: "#day",
    links: [
      ["Pastoral Care", "/boarding-life/pastoral-care/"],
      ["Food & Nutrition", "/boarding-life/food-and-nutrition/"],
      ["Facilities", "/boarding-life/facilities/"],
      ["Infirmary & Medical Facilities", "/boarding-life/facilities/"],
      ["Our House System", "/boarding-life/our-house-system/"],
      ["Teachers Profile", "/teachers-profile/"],
    ],
  },
  {
    label: "Beyond Academics",
    href: "#sports",
    links: [
      ["Sports", "/beyond-academics/sports/"],
      ["Beyond The Curriculum", "#difference"],
      ["Clubs & Societies", "/beyond-academics/clubs-and-societies/"],
      ["Celebrations", "/events/celebrations/"],
      ["Mentor & Mentee System", "/boarding-life/our-house-system/"],
      ["Career Counselling", "/academics/career-counselling/"],
      [
        "Rastaa Students Counselling",
        "/academics/raasta-students-counselling/",
      ],
    ],
  },
  {
    label: "Events",
    href: "#campus",
    links: [
      ["Sports Day", "/events/"],
      ["38th National Games", "/events/"],
      ["Founders Day", "/events/founders-day/"],
      ["Confluence", "/events/confluence/"],
      ["Prominent Personalities", "#guests"],
      ["Sports Achievements", "/about-tis/awards-achievements/"],
    ],
  },
  {
    label: "Admission",
    href: "#enquire",
    links: [
      ["Admission Procedure", "/admission-procedure/?p=33804"],
      ["Pay Fee Online", "https://tis.fedena.com/"],
      ["Fee Structure", "/admission-procedure/fee-structure/"],
      ["Scholarship Programs", "https://admission.tis.edu.in/"],
      ["Withdrawal Policy", "/admission-procedure/withdrawal-policy/"],
    ],
  },
  { label: "Mandatory Disclosure", href: "/cbse-documents/" },
  { label: "Alumni Network", href: "https://alumni.tis.edu.in/" },
  {
    label: "Quick Links",
    href: "#enquire",
    links: [
      ["Blogs", "/blog/"],
      ["Contact Us", "/contact-us/"],
      ["Newsletter", "/newsletter/"],
      ["Careers", "/careers/"],
      ["Transfer Certificate", "/admission-procedure/withdrawal-policy/"],
      ["Parent Testimonial", "#voices"],
    ],
  },
];

const UNSPLASH = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

/* Order and artwork of the cards in the full-screen menu */
const CARDS = [
  { label: "Home", href: "#top", image: "/home-new/feature-01-campus.webp" },
  { from: "About TIS", image: "/home-new/welcome-campus-watercolor.webp" },
  {
    from: "Admission",
    label: "Admissions",
    image: "/home-new/feature-03-career-guidance.webp",
  },
  { from: "Academics", image: "/home-new/academics-lab.webp" },
  { from: "Boarding Life", image: "/home-new/boarding-life.webp" },
  {
    from: "Beyond Academics",
    image: UNSPLASH("photo-1551958219-acbc608c6377"),
  },
  { from: "Events", image: UNSPLASH("photo-1501386761578-eac5c94b800a") },
  { from: "Mandatory Disclosure", image: "/home-new/feature-01-campus.webp" },
  {
    from: "Alumni Network",
    image: UNSPLASH("photo-1529390079861-591de354faf5"),
  },
  { from: "Quick Links", image: "/home-new/feature-05-dining.webp" },
].map((card) => {
  const source = NAV.find((item) => item.label === card.from);
  return { ...source, ...card, label: card.label || source.label };
});

/* ------------------------------- menu ribbon ------------------------------ */

const Menu = ({ open, setOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("About TIS");
  const ribbon = useRef(null);
  const panel = useRef(null);
  const current = CARDS.find((card) => card.label === section);

  /* Show the ribbon once the header has left the screen; on phones keep it under the red strip */
  useEffect(() => {
    const sync = () => {
      const nav = document.querySelector("[data-hn-nav]");
      const anchor = nav?.getClientRects().length
        ? nav
        : document.querySelector("[data-hn-menu-button]");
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
              ? "md:hover:translate-y-1.5"
              : "md:pointer-events-none md:invisible md:translate-y-[-105%] md:opacity-0"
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
              src="/home-new/school-logo.png"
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
            className="grid w-full flex-none grid-cols-5 gap-3.25 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-md:gap-1.75"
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
                    : { href: card.href })}
                  className={`group relative isolate flex aspect-[1.72/1] w-full min-w-0 cursor-pointer items-end justify-between gap-2.5 overflow-hidden border bg-[#e8e0d2] px-3.5 py-3.75 text-left text-[15.5px] font-semibold uppercase leading-[1.35] tracking-[.055em] text-paper transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-gold focus-visible:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary motion-reduce:transition-none max-xl:aspect-[1.55/1] max-lg:aspect-[1.45/1] max-lg:p-3 max-md:aspect-[2.2/1] max-md:min-h-17.5 max-md:px-2.25 max-md:py-2 max-md:text-[13.5px] max-md:tracking-[.035em] ${
                    active
                      ? "-translate-y-0.5 border-gold shadow-[0_13px_30px_rgba(112,5,30,.16),inset_0_0_0_1px_var(--color-gold)]"
                      : "border-[rgba(169,8,45,.18)] shadow-[0_9px_24px_rgba(32,33,30,.075)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundImage: `url("${card.image}")` }}
                    className={`pointer-events-none absolute inset-0 -z-20 bg-cover bg-center transition-[scale] duration-700 group-hover:scale-[1.065] ${active ? "scale-[1.065]" : ""}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 -z-10 bg-linear-to-t ${
                      active
                        ? "from-[rgba(112,5,30,.88)] via-[rgba(112,5,30,.26)] via-74% to-[rgba(32,33,30,.06)]"
                        : "from-[rgba(33,15,20,.82)] via-[rgba(33,15,20,.42)] via-40% to-[rgba(33,15,20,.08)]"
                    }`}
                  />
                  <span className="min-w-0 max-w-[calc(100%-32px)] [text-shadow:0_1px_8px_rgba(0,0,0,.22)]">
                    {card.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative z-1 grid size-6.75 flex-none place-items-center rounded-full border border-[rgba(255,253,248,.65)] bg-[rgba(32,33,30,.13)] text-[15px] font-normal leading-none max-md:size-5.75"
                  >
                    {card.links ? (
                      <span
                        className={`block size-1.75 border-b-[1.6px] border-r-[1.6px] border-current transition-[rotate] duration-200 ${active ? "rotate-45" : "-rotate-45"}`}
                      />
                    ) : (
                      "↗"
                    )}
                  </span>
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
                className="text-primary!"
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
                    href={href}
                    className="inline-flex min-h-12.25 w-fit max-w-full flex-wrap items-baseline py-3.25 text-[15.5px] font-semibold leading-[1.45] transition-colors after:ml-[.45em] after:text-[.78em] after:font-normal after:leading-none after:text-primary after:content-['↗'] hover:text-primary focus-visible:text-primary max-md:min-h-11 max-md:py-2.5 max-md:text-[13.5px]"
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

const TopBar = () => {
  return (
    <div
      data-hn-top
      className="absolute inset-x-0 top-0 z-60 bg-primary px-[4.5%] py-2 text-[11px] tracking-[0.04em] text-white max-md:py-1.75 max-md:pl-3 max-md:pr-19.5 max-md:text-[9px] max-md:leading-[1.28]"
    >
      Admissions Helpline: <a href="tel:+919837983791">+91-9837983791</a>{" "}
      <a
        href="tel:+919837983791"
        className="ml-2 underline underline-offset-3 max-md:ml-1"
      >
        Speak to admissions ↗
      </a>
    </div>
  );
};

/* --------------------------------- header --------------------------------- */

const NAV_LINK =
  "relative inline-block whitespace-nowrap pb-1.25 [text-shadow:0_1px_16px_rgba(0,0,0,0.35)] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold after:transition-[width] after:duration-300 hover:text-gold hover:after:w-full";

const NavBar = ({ openMenu }) => {
  return (
    <header className="absolute inset-x-0 top-8.25 z-50 text-white max-md:top-9">
      <div className="relative z-2 mx-auto w-[94%] max-md:w-[calc(100%-24px)]">
        <div className="relative flex h-32.5 items-start justify-between gap-4.5 max-md:h-20 max-md:gap-2">
          <a
            href="#top"
            aria-label="Tulas International School, home"
            className="absolute left-0 top-3.75 z-2 block leading-0 max-md:top-1.5"
          >
            <img
              src="/home-new/tis-logo.png"
              alt="Tulas International School logo"
              className="block h-43 w-36.5 object-contain object-left-top max-xl:h-37.5 max-xl:w-31 max-md:h-27.5 max-md:w-23"
            />
          </a>

          <nav
            data-hn-nav
            aria-label="Primary"
            className="ml-43.5 flex min-w-0 flex-1 items-center justify-between gap-3 whitespace-nowrap pt-8 font-serif text-[16px] leading-[1.2] tracking-[.03em] max-xl:text-[12px] max-lg:hidden"
          >
            {NAV.map((item, index) =>
              item.links ? (
                <div key={item.label} className="group relative">
                  <a href={item.href} className={`${NAV_LINK} pr-0.5`}>
                    {item.label}
                    <i
                      aria-hidden="true"
                      className="absolute -right-1.5 top-1.5 border-[3px] border-transparent border-t-current"
                    />
                  </a>
                  <ul
                    className={`invisible absolute top-full z-75 min-w-59 max-w-[min(300px,84vw)] translate-y-2 whitespace-normal border-t-2 border-primary bg-paper py-2.25 text-ink opacity-0 shadow-[0_18px_40px_rgba(32,33,30,.18)] transition-all duration-250 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-[:hover]:visible group-[:hover]:translate-y-0 group-[:hover]:opacity-100 ${
                      index === NAV.length - 1 ? "right-0" : "-left-4"
                    }`}
                  >
                    {item.links.map(([label, href]) => (
                      <li key={label}>
                        <a
                          href={href}
                          className="block px-4 py-2.25 font-sans text-xs leading-[1.35] tracking-normal hover:bg-cream hover:text-primary"
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <a key={item.label} href={item.href} className={NAV_LINK}>
                  {item.label}
                </a>
              ),
            )}
          </nav>

          <HeaderMenuButton onClick={openMenu} />
        </div>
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
