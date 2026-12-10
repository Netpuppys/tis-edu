'use client';

import { Forum, Raleway } from 'next/font/google';
import { useEffect, useImperativeHandle, useId, useRef, useState, useSyncExternalStore } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

import { Button, LinkButton } from '@/components/common/Button';
import Image from '@/components/common/Image';
import Text from '@/components/common/Text';

const forum = Forum({ subsets: ['latin'], weight: '400', variable: '--hn-serif' });
const raleway = Raleway({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--hn-sans' });

const THEME =
  '[--red:#a9082d] [--dark:#70051e] [--paper:#fffdf8] [--cream:#f5f1e8] [--ink:#20211e] [--muted:#686a63] [--gold:#d7bd7c] [--teal:#8ed4ce] [--font-heading:var(--hn-serif)]';

export default function HomeNew() {
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();

  /* Smooth anchor scrolling that clears the sticky header */
  useEffect(() => {
    const { style } = document.documentElement;
    const previous = [style.scrollBehavior, style.scrollPaddingTop];
    style.scrollBehavior = 'smooth';
    style.scrollPaddingTop = window.innerWidth <= 800 ? '72px' : '84px';
    return () => {
      [style.scrollBehavior, style.scrollPaddingTop] = previous;
    };
  }, []);

  return (
    <div
      id="top"
      className={`${forum.variable} ${raleway.variable} ${THEME} relative min-h-screen overflow-x-clip bg-[#fffdf8] max-[761px]:pb-[54px] font-[family-name:var(--hn-sans)] leading-[1.55] text-[#20211e] lining-nums`}
    >
      <a
        href="#main"
        className="fixed left-3 top-3 z-[200] -translate-y-[220%] bg-[#20211e] px-4 py-2.5 text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Menu open={menuOpen} setOpen={setMenuOpen} />
      <TopBar />
      <Header openMenu={() => setMenuOpen(true)} />
      <main id="main">
        <Hero />
        <FactsStrip />
        <HeroEnquiry />
        <Welcome />
        <Rankings />
        <Difference />
        <Film />
        <DayAtTis />
        <Sports />
        <Events />
        <Awards />
        <Voices />
        <Guests />
        <GlobalPathways />
        <Tour />
        <WaStrip />
        <Faq />
        <Enquire />
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
}

/* ---------------------------------- data ---------------------------------- */

const SITE = 'https://tis.edu.in';

const NAV = [
  {
    label: 'About TIS',
    href: '#welcome',
    links: [
      ['Our History', `${SITE}/about-tis/our-history/`],
      ['Why Choose Us?', `${SITE}/about-tis/why-choose-us/`],
      ['Vision & Mission', `${SITE}/about-tis/vision-mission/`],
      ['Awards & Achievements', `${SITE}/about-tis/awards-achievements/`],
      ["Headmaster's Profile", `${SITE}/about-tis/about-management/`],
      ['Our Management', `${SITE}/about-tis/about-management/`],
      ['Virtual Tour', '#tour'],
    ],
  },
  {
    label: 'Academics',
    href: '#difference',
    links: [
      ['Pedagogy', `${SITE}/academics/pedagogy/`],
      ['Curriculum', `${SITE}/academics/affilation/`],
      ['Streams Offered', `${SITE}/academics/affilation/`],
      ['International Tie-Ups', '#global'],
      ['Publications', `${SITE}/academics/publications/`],
      ['Digital Workstations', `${SITE}/digital-workstations/`],
      ['Awadh Tinkering Lab', `${SITE}/awadh-tinkering-lab/`],
    ],
  },
  {
    label: 'Boarding Life',
    href: '#day',
    links: [
      ['Pastoral Care', `${SITE}/boarding-life/pastoral-care/`],
      ['Food & Nutrition', `${SITE}/boarding-life/food-and-nutrition/`],
      ['Facilities', `${SITE}/boarding-life/facilities/`],
      ['Infirmary & Medical Facilities', `${SITE}/boarding-life/facilities/`],
      ['Our House System', `${SITE}/boarding-life/our-house-system/`],
      ['Teachers Profile', `${SITE}/teachers-profile/`],
    ],
  },
  {
    label: 'Beyond Academics',
    href: '#sports',
    links: [
      ['Sports', `${SITE}/beyond-academics/sports/`],
      ['Beyond The Curriculum', '#difference'],
      ['Clubs & Societies', `${SITE}/beyond-academics/clubs-and-societies/`],
      ['Celebrations', `${SITE}/events/celebrations/`],
      ['Mentor & Mentee System', `${SITE}/boarding-life/our-house-system/`],
      ['Career Counselling', `${SITE}/academics/career-counselling/`],
      ['Rastaa Students Counselling', `${SITE}/academics/raasta-students-counselling/`],
    ],
  },
  {
    label: 'Events',
    href: '#campus',
    links: [
      ['Sports Day', `${SITE}/events/`],
      ['38th National Games', `${SITE}/events/`],
      ['Founders Day', `${SITE}/events/founders-day/`],
      ['Confluence', `${SITE}/events/confluence/`],
      ['Prominent Personalities', '#guests'],
      ['Sports Achievements', `${SITE}/about-tis/awards-achievements/`],
    ],
  },
  {
    label: 'Admission',
    href: '#enquire',
    links: [
      ['Admission Procedure', `${SITE}/admission-procedure/?p=33804`],
      ['Pay Fee Online', 'https://tis.fedena.com/'],
      ['Fee Structure', `${SITE}/admission-procedure/fee-structure/`],
      ['Scholarship Programs', 'https://admission.tis.edu.in/'],
      ['Withdrawal Policy', `${SITE}/admission-procedure/withdrawal-policy/`],
    ],
  },
  { label: 'Mandatory Disclosure', href: `${SITE}/cbse-documents/` },
  { label: 'Alumni Network', href: 'https://alumni.tis.edu.in/' },
  {
    label: 'Quick Links',
    href: '#enquire',
    links: [
      ['Blogs', `${SITE}/blog/`],
      ['Contact Us', `${SITE}/contact-us/`],
      ['Newsletter', `${SITE}/newsletter/`],
      ['Careers', `${SITE}/careers/`],
      ['Transfer Certificate', `${SITE}/admission-procedure/withdrawal-policy/`],
      ['Parent Testimonial', '#voices'],
    ],
  },
];

const UNSPLASH = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

/* Order and artwork of the cards in the full-screen menu */
const CARDS = [
  { label: 'Home', href: '#top', image: '/home-new/feature-01-campus.webp' },
  { from: 'About TIS', image: '/home-new/welcome-campus-watercolor.webp' },
  { from: 'Admission', label: 'Admissions', image: '/home-new/feature-03-career-guidance.webp' },
  { from: 'Academics', image: '/home-new/academics-lab.webp' },
  { from: 'Boarding Life', image: '/home-new/boarding-life.webp' },
  { from: 'Beyond Academics', image: UNSPLASH('photo-1551958219-acbc608c6377') },
  { from: 'Events', image: UNSPLASH('photo-1501386761578-eac5c94b800a') },
  { from: 'Mandatory Disclosure', image: '/home-new/feature-01-campus.webp' },
  { from: 'Alumni Network', image: UNSPLASH('photo-1529390079861-591de354faf5') },
  { from: 'Quick Links', image: '/home-new/feature-05-dining.webp' },
].map((card) => {
  const source = NAV.find((item) => item.label === card.from);
  return { ...source, ...card, label: card.label || source.label };
});

/* ------------------------------- menu ribbon ------------------------------ */

const Menu = ({ open, setOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState('About TIS');
  const ribbon = useRef(null);
  const panel = useRef(null);
  const current = CARDS.find((card) => card.label === section);

  /* Show the ribbon once the header has left the screen; on phones keep it under the red strip */
  useEffect(() => {
    const sync = () => {
      const nav = document.querySelector('[data-hn-nav]');
      const anchor = nav?.getClientRects().length ? nav : document.querySelector('[data-hn-menu-button]');
      const bottom = anchor?.getClientRects().length ? window.scrollY + anchor.getBoundingClientRect().bottom : 120;
      setScrolled(window.scrollY > Math.max(24, bottom + 2));

      const el = ribbon.current;
      if (!el) return;
      if (window.matchMedia('(max-width: 760px)').matches) {
        const notice = document.querySelector('[data-hn-top]')?.getBoundingClientRect().bottom || 0;
        el.style.top = `${open ? 0 : Math.max(0, notice)}px`;
      } else {
        el.style.removeProperty('top');
      }
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [open]);

  /* Scroll lock, Escape and focus trap while the menu is open */
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => panel.current?.querySelector('[data-hn-card]')?.focus({ preventScroll: true }));

    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        ribbon.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== 'Tab') return;
      const items = [...panel.current.querySelectorAll('a[href], button:not([disabled])')];
      const first = items[0];
      const last = items[items.length - 1];
      const outside = !panel.current.contains(document.activeElement);
      if (event.shiftKey && (outside || document.activeElement === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (outside || document.activeElement === last)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, setOpen]);

  return (
    <>
      <Button
        ref={ribbon}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mob"
        className={`group fixed! right-[3.2%] top-0 z-[95] flex! justify-start! hover:opacity-100 h-[clamp(230px,16vw,250px)] w-[clamp(82px,5.8vw,96px)] cursor-pointer flex-col items-center gap-[15px]! bg-[#a9082d] pt-[66px] text-[#fffdf8] shadow-[0_16px_38px_rgba(112,5,30,0.35)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)] [transition:opacity_.22s_ease,translate_.46s_cubic-bezier(.22,1,.36,1),background-color_.25s_ease] hover:bg-[#70051e] motion-reduce:transition-none max-[1101px]:h-[178px] max-[1101px]:pt-11 max-[801px]:right-[3%] max-[801px]:h-[148px] max-[801px]:w-16 max-[801px]:gap-[13px]! max-[801px]:pt-[25px] max-[761px]:visible max-[761px]:pointer-events-auto max-[761px]:right-[9px] max-[761px]:top-[26px] max-[761px]:h-[150px] max-[761px]:w-[74px] max-[761px]:translate-y-0 max-[761px]:gap-[11px]! max-[761px]:pt-[22px] max-[761px]:opacity-100 max-[601px]:h-36 max-[601px]:w-[70px] max-[601px]:pt-5 max-[381px]:right-2 max-[381px]:h-[134px] max-[381px]:w-16 max-[381px]:pt-[18px] ${
          open
            ? 'min-[761px]:-translate-y-[34px] min-[761px]:hover:-translate-y-[29px]'
            : scrolled
              ? 'min-[761px]:hover:translate-y-1.5'
              : 'min-[761px]:pointer-events-none min-[761px]:invisible min-[761px]:-translate-y-[105%] min-[761px]:opacity-0'
        }`}
      >
        <span className="font-[family-name:var(--hn-serif)] text-lg leading-[1.1] tracking-[0.05em] max-[761px]:text-sm max-[381px]:text-[12.5px]">
          {open ? 'Close' : 'Menu'}
        </span>
        <span className="grid w-[clamp(38px,3vw,46px)] gap-[9px] max-[801px]:w-[38px] max-[801px]:gap-1.5 max-[761px]:gap-[7px] max-[601px]:w-[35px] max-[601px]:gap-1.5 max-[381px]:w-8 max-[381px]:gap-[5.5px]" aria-hidden="true">
          <i className="block h-[1.5px] bg-[#fffdf8]" />
          <i className="block h-[1.5px] bg-[#fffdf8] transition-transform duration-300 group-hover:scale-x-[0.7]" />
          <i className="block h-[1.5px] bg-[#fffdf8]" />
        </span>
      </Button>

      <nav
        id="mob"
        ref={panel}
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
        onClick={(event) => event.target.closest('a') && setOpen(false)}
        className={`fixed inset-0 z-[90] flex h-svh flex-col overflow-hidden overscroll-contain bg-[#fffdf8] bg-[radial-gradient(circle_at_8%_12%,rgba(215,189,124,.12),transparent_27%),radial-gradient(circle_at_92%_86%,rgba(169,8,45,.045),transparent_30%)] text-[#20211e] [transition:opacity_.4s_cubic-bezier(.22,1,.36,1),visibility_.4s] motion-reduce:transition-none ${
          open ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div className="mx-auto flex w-[min(1460px,91vw)] flex-none items-end justify-between gap-6 border-b border-[rgba(169,8,45,.18)] pb-5 pr-[135px] pt-[clamp(76px,9vh,112px)] max-[1201px]:pr-[118px] max-[761px]:w-[calc(100%-36px)] max-[761px]:max-w-[520px] max-[761px]:pb-2 max-[761px]:pr-[82px] max-[761px]:pt-5 max-[381px]:w-[calc(100%-28px)] max-[381px]:pb-[7px] max-[381px]:pt-4">
          <div className="flex flex-none items-center gap-[clamp(12px,1.4vw,22px)] max-[901px]:min-[761px]:flex-col max-[901px]:min-[761px]:items-start max-[761px]:gap-[11px]">
            <img src="/home-new/school-logo.png" alt="Tulas International School logo" className="aspect-square h-auto w-[clamp(68px,5.5vw,82px)] object-contain max-[761px]:w-12" />
            <h2 className="font-[family-name:var(--hn-serif)] text-[clamp(28px,3.1vw,44px)] uppercase leading-none tracking-[.015em] text-[#a9082d] max-[761px]:text-[clamp(26px,6.4vw,32px)]">
              Menu
            </h2>
          </div>
        </div>

        <div className="mx-auto flex min-h-0 w-[min(1460px,91vw)] flex-1 flex-col gap-[clamp(17px,2vw,26px)] overflow-y-auto overflow-x-hidden overscroll-contain pb-[30px] pt-[clamp(18px,2.2vw,30px)] [scrollbar-color:#d7bd7c_transparent] [scrollbar-width:thin] max-[761px]:w-[calc(100%-36px)] max-[761px]:max-w-[520px] max-[761px]:gap-[9px] max-[761px]:pb-[calc(76px+env(safe-area-inset-bottom,0px))] max-[761px]:pt-2 max-[381px]:w-[calc(100%-28px)]">
          <div className="grid w-full flex-none grid-cols-5 gap-[13px] max-[1201px]:grid-cols-4 max-[901px]:grid-cols-3 max-[761px]:grid-cols-2 max-[761px]:gap-[7px]" role="group" aria-label="Main menu categories">
            {CARDS.map((card) => {
              const active = card.links && card.label === section;
              const Card = card.links ? 'button' : 'a';
              return (
                <Card
                  key={card.label}
                  data-hn-card
                  {...(card.links
                    ? { type: 'button', 'aria-pressed': Boolean(active), 'aria-controls': 'mobSecondaryLinks', onClick: () => setSection(card.label) }
                    : { href: card.href })}
                  className={`group relative isolate flex aspect-[1.72/1] w-full min-w-0 cursor-pointer items-end justify-between gap-2.5 overflow-hidden border bg-[#e8e0d2] px-3.5 py-[15px] text-left text-[15.5px] font-semibold uppercase leading-[1.35] tracking-[.055em] text-[#fffdf8] transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-[#d7bd7c] focus-visible:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#a9082d] motion-reduce:transition-none max-[1201px]:aspect-[1.55/1] max-[901px]:aspect-[1.45/1] max-[901px]:p-3 max-[761px]:aspect-[2.2/1] max-[761px]:min-h-[70px] max-[761px]:px-[9px] max-[761px]:py-2 max-[761px]:text-[13.5px] max-[761px]:tracking-[.035em] max-[381px]:aspect-[2/1] max-[381px]:min-h-[68px] max-[381px]:text-[12.5px] ${
                    active
                      ? '-translate-y-0.5 border-[#d7bd7c] shadow-[0_13px_30px_rgba(112,5,30,.16),inset_0_0_0_1px_#d7bd7c]'
                      : 'border-[rgba(169,8,45,.18)] shadow-[0_9px_24px_rgba(32,33,30,.075)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundImage: `url("${card.image}")` }}
                    className={`pointer-events-none absolute inset-0 -z-20 bg-cover bg-center transition-[scale] duration-700 group-hover:scale-[1.065] ${active ? 'scale-[1.065]' : ''}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 -z-10 bg-linear-to-t ${
                      active
                        ? 'from-[rgba(112,5,30,.88)] via-[rgba(112,5,30,.26)] via-[74%] to-[rgba(32,33,30,.06)]'
                        : 'from-[rgba(33,15,20,.82)] via-[rgba(33,15,20,.42)] via-40% to-[rgba(33,15,20,.08)]'
                    }`}
                  />
                  <span className="min-w-0 max-w-[calc(100%-32px)] [text-shadow:0_1px_8px_rgba(0,0,0,.22)]">{card.label}</span>
                  <span aria-hidden="true" className="relative z-[1] grid size-[27px] flex-none place-items-center rounded-full border border-[rgba(255,253,248,.65)] bg-[rgba(32,33,30,.13)] text-[15px] font-normal leading-none max-[761px]:size-[23px]">
                    {card.links ? (
                      <span className={`block size-[7px] border-b-[1.6px] border-r-[1.6px] border-current transition-[rotate] duration-200 ${active ? 'rotate-45' : '-rotate-45'}`} />
                    ) : (
                      '↗'
                    )}
                  </span>
                </Card>
              );
            })}
          </div>

          <section className="min-w-0 flex-none pb-2 pt-[clamp(14px,1.8vw,26px)] max-[761px]:pb-1.5 max-[761px]:pt-3" aria-labelledby="mobSecondaryTitle" aria-live="polite">
            <div className="border-b border-[rgba(32,33,30,.12)] pb-2 max-[761px]:pb-[5px]">
              <h3 id="mobSecondaryTitle" className="font-[family-name:var(--hn-serif)] text-[clamp(22px,2.2vw,30px)] leading-[1.1] text-[#a9082d] max-[761px]:text-[clamp(20px,5.2vw,23px)]">
                {current.label}
              </h3>
            </div>
            <ul id="mobSecondaryLinks" className="mt-2 grid grid-cols-3 gap-x-[clamp(15px,2.2vw,32px)] max-[1201px]:grid-cols-2 max-[761px]:mt-[5px] max-[761px]:grid-cols-1">
              {current.links.map(([label, href]) => (
                <li key={label} className="relative min-w-0 border-b border-[rgba(32,33,30,.085)] pl-[19px] before:absolute before:left-px before:top-1/2 before:-translate-y-1/2 before:text-[15px] before:leading-none before:text-[#a9082d] before:content-['•'] max-[761px]:pl-[17px]">
                  <a
                    href={href}
                    className="inline-flex min-h-[49px] w-fit max-w-full flex-wrap items-baseline py-[13px] text-[15.5px] font-semibold leading-[1.45] transition-colors after:ml-[.45em] after:text-[.78em] after:font-normal after:leading-none after:text-[#a9082d] after:content-['↗'] hover:text-[#a9082d] focus-visible:text-[#a9082d] max-[761px]:min-h-11 max-[761px]:py-2.5 max-[761px]:text-[13.5px] max-[381px]:text-[12.5px]"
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
      className="absolute inset-x-0 top-0 z-[60] bg-[#a9082d] px-[4.5%] py-2 text-[11px] tracking-[0.04em] text-white max-[761px]:py-[7px] max-[761px]:pl-3 max-[761px]:pr-[82px] max-[761px]:text-[9px] max-[761px]:leading-[1.28] max-[601px]:pr-[78px] max-[381px]:pl-2.5 max-[381px]:pr-[74px] max-[381px]:text-[8.5px]"
    >
      Admissions Helpline: <a href="tel:+919837983791">+91-9837983791</a>{' '}
      <a href="tel:+919837983791" className="ml-2 underline underline-offset-3 max-[761px]:ml-1">
        Speak to admissions ↗
      </a>
    </div>
  );
};

/* --------------------------------- header --------------------------------- */

const NAV_LINK =
  "relative inline-block whitespace-nowrap pb-[5px] [text-shadow:0_1px_16px_rgba(0,0,0,0.35)] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#d7bd7c] after:transition-[width] after:duration-300 hover:text-[#d7bd7c] hover:after:w-full";

const Header = ({ openMenu }) => {
  return (
    <header className="absolute inset-x-0 top-[33px] z-50 text-white max-[761px]:top-9">
      <div className="relative z-[2] mx-auto w-[94%] max-[761px]:w-[calc(100%-24px)]">
        <div className="relative flex h-[clamp(92px,9vw,150px)] items-start justify-between gap-[18px] max-[761px]:h-20 max-[761px]:gap-2">
          <a href="#top" aria-label="Tulas International School, home" className="absolute left-0 top-[15px] z-[2] block leading-[0] max-[761px]:top-1.5">
            <img
              src="/home-new/tis-logo.png"
              alt="Tulas International School logo"
              className="block h-[clamp(158px,12vw,196px)] w-[clamp(132px,10.2vw,166px)] object-contain object-left-top max-[1301px]:h-[150px] max-[1301px]:w-[124px] max-[1101px]:h-[clamp(126px,15vw,162px)] max-[1101px]:w-[clamp(104px,13vw,138px)] max-[761px]:h-[114px] max-[761px]:w-24 max-[601px]:h-[110px] max-[601px]:w-[92px] max-[381px]:h-[100px] max-[381px]:w-[84px]"
            />
          </a>

          <nav
            data-hn-nav
            aria-label="Primary"
            className="ml-[calc(clamp(145px,11vw,175px)+16px)] flex min-w-0 flex-1 items-center justify-between gap-[clamp(8px,0.9vw,14px)] whitespace-nowrap pt-[clamp(22px,2.25vw,34px)] font-[family-name:var(--hn-serif)] text-[clamp(14px,1.15vw,19px)] leading-[1.2] tracking-[.03em] max-[1301px]:text-[clamp(12px,1.05vw,14px)] max-[1101px]:hidden"
          >
            {NAV.map((item, index) =>
              item.links ? (
                <div key={item.label} className="group relative">
                  <a href={item.href} className={`${NAV_LINK} pr-0.5`}>
                    {item.label}
                    <i aria-hidden="true" className="absolute -right-1.5 top-1.5 border-[3px] border-transparent border-t-current" />
                  </a>
                  <ul
                    className={`invisible absolute top-full z-[75] min-w-[236px] max-w-[min(300px,84vw)] translate-y-2 whitespace-normal border-t-2 border-[#a9082d] bg-[#fffdf8] py-[9px] text-[#20211e] opacity-0 shadow-[0_18px_40px_rgba(32,33,30,.18)] transition-all duration-250 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${
                      index === NAV.length - 1 ? 'right-0' : '-left-4'
                    }`}
                  >
                    {item.links.map(([label, href]) => (
                      <li key={label}>
                        <a href={href} className="block px-4 py-[9px] font-[family-name:var(--hn-sans)] text-xs leading-[1.35] tracking-normal hover:bg-[#f5f1e8] hover:text-[#a9082d]">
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
      className="absolute right-2.5 top-[19px] z-[55] hidden min-w-[82px] cursor-pointer flex-col items-center justify-center gap-[9px] border border-white/70 bg-[rgba(112,5,30,.52)] px-3 py-2.5 font-[family-name:var(--hn-serif)] text-[13px] leading-[1.1] text-white max-[1101px]:min-[761px]:flex"
    >
      <span>Menu</span>
      <span className="grid w-[27px] gap-[5px]" aria-hidden="true">
        <i className="block h-[1.5px] bg-current" />
        <i className="block h-[1.5px] bg-current" />
        <i className="block h-[1.5px] bg-current" />
      </span>
    </button>
  );
};

/* ---------------------------------- hero ---------------------------------- */

const Hero = () => {
  return (
    <section className="relative flex h-svh max-h-[1240px] min-h-[620px] items-end justify-center overflow-hidden bg-[#70051e] pb-[clamp(40px,7vh,88px)] text-center text-white max-[761px]:max-h-[900px] max-[761px]:min-h-[min(560px,100svh)] max-[761px]:pb-[clamp(44px,7svh,62px)]">
      {/* 2D placeholder art (stands in for the hero video) */}
      <div className="pointer-events-none absolute inset-0 z-0 isolate overflow-hidden bg-linear-135 from-[#59071c] via-[#861331] to-[#4b0718]" aria-hidden="true">
        <span className="absolute right-[8%] top-[7%] aspect-square w-[clamp(210px,30vw,470px)] rounded-full border border-[rgba(255,253,248,0.15)] bg-[rgba(215,189,124,0.13)]" />
        <span className="absolute right-[16%] top-[15%] aspect-square w-[clamp(70px,9vw,130px)] rounded-full bg-[rgba(215,189,124,0.42)] shadow-[0_0_0_18px_rgba(215,189,124,0.045),0_0_0_40px_rgba(215,189,124,0.025)] max-[701px]:right-[9%] max-[701px]:top-[18%]" />
        <span className="absolute bottom-[13%] left-[-8%] block h-[35%] w-[88%] bg-[rgba(255,253,248,0.075)] [clip-path:polygon(0_60%,14%_43%,28%_55%,46%_16%,63%_49%,78%_29%,100%_55%,100%_100%,0_100%)] max-[701px]:h-[30%] max-[701px]:w-[115%]" />
        <span className="absolute bottom-[10%] right-[-8%] block h-[28%] w-[78%] bg-[rgba(32,3,12,0.19)] [clip-path:polygon(0_57%,18%_30%,36%_53%,55%_19%,74%_48%,100%_25%,100%_100%,0_100%)] max-[701px]:h-[25%] max-[701px]:w-[105%]" />
        <div className="absolute bottom-[15%] left-1/2 z-[2] h-[clamp(100px,17vh,190px)] w-[min(62vw,780px)] -translate-x-1/2 opacity-[0.74] max-[701px]:h-[115px] max-[701px]:w-[94vw]">
          <span className="absolute left-[12%] top-0 h-[34%] w-[76%] bg-[rgba(255,253,248,0.16)] [clip-path:polygon(0_100%,50%_0,100%_100%)]" />
          <span className="absolute inset-x-[19%] bottom-0 h-[72%] border border-b-0 border-[rgba(255,253,248,0.19)] bg-[rgba(255,253,248,0.055)] bg-[image:repeating-linear-gradient(90deg,transparent_0,transparent_12.1%,rgba(255,253,248,0.18)_12.2%,rgba(255,253,248,0.18)_12.5%),repeating-linear-gradient(0deg,transparent_0,transparent_30%,rgba(255,253,248,0.13)_30.5%,rgba(255,253,248,0.13)_31.5%)]" />
        </div>
        <span className="absolute inset-x-0 bottom-0 h-[14%] border-t border-[rgba(255,253,248,0.10)] bg-[rgba(29,3,11,0.23)]" />
        <span className="absolute inset-0 bg-linear-to-b from-[rgba(35,3,12,0.04)] via-transparent via-[42%] to-[rgba(35,3,12,0.20)]" />
      </div>

      <div className="relative z-[3] mx-auto flex w-[min(1180px,92%)] flex-col items-center text-center max-[761px]:w-[calc(100%-36px)] max-[761px]:max-w-[640px] max-[381px]:w-[calc(100%-28px)]">
        <div className="text-center">
          <div className="mb-[clamp(8px,1.3vw,18px)] font-[family-name:var(--hn-serif)] text-[clamp(15px,1.75vw,27px)] tracking-[0.03em] [text-shadow:0_2px_18px_rgba(0,0,0,0.4)] max-[761px]:mb-[clamp(10px,3vw,16px)] max-[761px]:text-[clamp(16px,4.2vw,20px)] max-[761px]:leading-[1.35]">
            Rooted in values. Ready for tomorrow.
          </div>
          <h1 className="flex w-full flex-col items-center whitespace-nowrap font-[family-name:var(--hn-serif)] text-[calc(clamp(20.4px,3.18vw,52.8px)+5px)] uppercase leading-[1.04] tracking-[0.12em] [text-shadow:0_12px_34px_rgba(0,0,0,0.35)] max-[801px]:whitespace-normal max-[801px]:text-[clamp(34px,5.2vw,42px)] max-[761px]:text-[clamp(27px,8vw,35px)] max-[761px]:leading-[1.08] max-[381px]:text-[clamp(26px,8.1vw,30px)]">
            <span className="mb-[0.16em] block animate-hn-kicker whitespace-nowrap indent-[0.18em] text-[0.54em] leading-[1.12] tracking-[0.18em] motion-reduce:animate-none max-[761px]:mb-[.28em] max-[761px]:whitespace-normal max-[761px]:indent-[.10em] max-[761px]:text-[clamp(16px,4.5vw,20px)] max-[761px]:leading-[1.2] max-[761px]:tracking-[.10em] max-[381px]:text-[clamp(15px,4.8vw,18px)]">
              Experience
            </span>
            <span className="relative block max-w-full animate-hn-title whitespace-nowrap indent-[0.11em] leading-[1.02] tracking-[0.11em] after:absolute after:inset-x-[12%] after:bottom-[-0.14em] after:h-px after:animate-hn-line after:bg-linear-to-r after:from-transparent after:via-[rgba(215,189,124,0.92)] after:to-transparent after:content-[''] motion-reduce:animate-none motion-reduce:after:animate-none max-[801px]:tracking-[0.06em] max-[761px]:indent-0 max-[761px]:tracking-[.018em] max-[381px]:text-[clamp(20px,6.5vw,23px)] max-[381px]:tracking-[.015em]">
              The Modern Gurukul
            </span>
          </h1>
          <p className="sr-only">
            A co-ed CBSE boarding school where traditional values meet modern learning, preparing children for life beyond the classroom.
          </p>
        </div>
        <a href="#welcome" aria-label="Scroll to the next section" className="mt-[clamp(12px,2vw,28px)] block animate-hn-cue opacity-95 motion-reduce:animate-none max-[761px]:mt-3.5">
          <svg viewBox="0 0 26 68" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="block h-auto w-[clamp(20px,1.8vw,28px)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
            <path d="M13 2v62M5 54l8 10 8-10" />
          </svg>
        </a>
      </div>
    </section>
  );
};

/* ------------------------------ shared pieces ----------------------------- */

const WRAP = 'mx-auto w-[min(1380px,91%)] max-[761px]:w-[calc(100%-32px)]';
const NOTCH_IN = '[clip-path:polygon(0_0,100%_0,calc(100%-14px)_50%,100%_100%,0_100%)]';
const SHADOW = 'shadow-[0_18px_44px_rgba(112,5,30,.14)]';
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (k) => k * k * (3 - 2 * k);
const isPhone = () => window.matchMedia('(max-width: 760px)').matches;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Runs `frame` once per animation frame on scroll/resize; return true to keep animating */
const useScrollFrame = (frame) => {
  const latest = useRef(frame);
  useEffect(() => {
    latest.current = frame;
  });
  useEffect(() => {
    let id = 0;
    const run = () => {
      id = 0;
      if (latest.current()) schedule();
    };
    const schedule = () => {
      id ||= requestAnimationFrame(run);
    };
    const events = ['scroll', 'resize', 'load'];
    events.forEach((name) => window.addEventListener(name, schedule, { passive: true }));
    schedule();
    return () => {
      events.forEach((name) => window.removeEventListener(name, schedule));
      cancelAnimationFrame(id);
    };
  }, []);
};

/* Fades in every [data-reveal] element the first time it is seen */
const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.in = '';
          observer.unobserve(entry.target);
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};
const REVEAL = 'translate-y-[18px] opacity-0 transition-[opacity,translate,rotate] duration-500 data-in:translate-y-0 data-in:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100';

const Cta = ({ tone = 'red', className = '', ...props }) => (
  <LinkButton
    {...props}
    className={`min-h-[46px] py-2.5 pl-[22px] pr-8 text-[11px] font-semibold uppercase tracking-[.1em] ${NOTCH_IN} ${
      tone === 'red' ? 'bg-(--red) text-white hover:bg-(--dark)' : 'bg-(--paper) text-(--red) hover:bg-white'
    } ${className}`}
  />
);

/* Image revealed through a growing, ragged-edged circle */
const Splash = ({ ref, image, width, height, freq, seed, scale, radius, octaves = 3, fit = 'xMidYMid meet', className, imageClass }) => {
  const id = useId().replace(/:/g, '');
  const circle = useRef(null);
  const art = useRef(null);
  useImperativeHandle(
    ref,
    () => ({
      reveal(p) {
        circle.current?.setAttribute('r', String(radius * p));
        if (p >= 0.999) art.current?.removeAttribute('mask');
        else art.current?.setAttribute('mask', `url(#mask${id})`);
      },
    }),
    [id, radius],
  );
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio={fit} aria-hidden="true" className={className}>
      <defs>
        <filter id={`edge${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={octaves} seed={seed} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={scale} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <mask id={`mask${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
          <circle ref={circle} cx={width / 2} cy={height / 2} r="0" fill="#fff" filter={`url(#edge${id})`} />
        </mask>
      </defs>
      <image ref={art} href={image} width={width} height={height} preserveAspectRatio={fit} mask={`url(#mask${id})`} className={imageClass} />
    </svg>
  );
};

/* Picture slot: shows an image, lets an editor replace or remove it (kept in this browser) */
const SLOT_EVENT = 'tis-img';
const subscribeSlots = (notify) => {
  window.addEventListener(SLOT_EVENT, notify);
  return () => window.removeEventListener(SLOT_EVENT, notify);
};

const saveSlot = (id, value) => {
  try {
    localStorage.setItem(`tis-img:${id}`, value);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(SLOT_EVENT));
};

const uploadSlot = async (id, file) => {
  if (!file) return;
  const bitmap = await createImageBitmap(file);
  const ratio = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width * ratio;
  canvas.height = bitmap.height * ratio;
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  saveSlot(id, canvas.toDataURL('image/jpeg', 0.82));
};

const ImageSlot = ({ id, src = '', tag, fallback, className = '' }) => {
  const stored = useSyncExternalStore(subscribeSlots, () => localStorage.getItem(`tis-img:${id}`), () => null);
  const value = stored ?? src;
  return (
    <div className={`group/slot relative overflow-hidden bg-(--cream) ${className}`}>
      {value ? (
        <Image src={value} alt="" fill sizes="(max-width: 760px) 60vw, 40vw" className="object-cover" />
      ) : (
        <>
          {fallback && <span aria-hidden="true" style={{ backgroundImage: `url("${fallback}")` }} className="absolute inset-0 hidden bg-cover bg-center max-[761px]:block" />}
          <span className={`absolute inset-0 grid place-items-center text-[11px] uppercase tracking-[.1em] text-(--muted) ${fallback ? 'max-[761px]:hidden' : ''}`}>
            Add image
          </span>
        </>
      )}
      {tag && <span className="absolute bottom-2 left-2 bg-(--paper) px-2 py-1 text-[10px] font-semibold uppercase tracking-[.08em] text-(--red)">{tag}</span>}
      <input
        type="file"
        accept="image/*"
        aria-label="Add image"
        onChange={(event) => uploadSlot(id, event.target.files[0])}
        className={`absolute inset-0 cursor-pointer opacity-0 ${fallback ? 'max-[761px]:hidden' : ''}`}
      />
      {value && (
        <Button
          type="button"
          aria-label="Remove image"
          onClick={() => saveSlot(id, '')}
          className="absolute! right-2 top-2 size-7 rounded-full bg-black/60 text-white opacity-0 group-hover/slot:opacity-100 focus-visible:opacity-100"
        >
          ×
        </Button>
      )}
    </div>
  );
};

/* Centred or left-aligned section heading */
const Heading = ({ title, intro, variant = 'title', className = '', introClass = 'text-(--muted)' }) => (
  <header data-reveal className={`${REVEAL} ${className}`}>
    <Text as="h2" variant={variant} className="text-(--red)">
      {title}
    </Text>
    {intro && (
      <Text variant="lead" className={`mt-3 ${introClass}`}>
        {intro}
      </Text>
    )}
  </header>
);

const Rail = ({ children }) => (
  <div className="flex snap-x snap-mandatory gap-7 overflow-x-auto px-[max(24px,calc((100vw-1240px)/2))] pb-9 pt-6 [scrollbar-color:var(--gold)_transparent] [scrollbar-width:thin] max-[761px]:grid max-[761px]:grid-cols-2 max-[761px]:gap-3 max-[761px]:overflow-visible max-[761px]:px-4 max-[761px]:pb-4">
    {children}
  </div>
);

const RailCard = ({ className = '', ...props }) => (
  <article
    data-reveal
    {...props}
    className={`${REVEAL} flex shrink-0 basis-[clamp(310px,35vw,450px)] snap-start flex-col border border-[rgba(112,5,30,.2)] bg-(--paper) p-3 pb-[18px] ${SHADOW} odd:-rotate-[1.2deg] even:rotate-[1.2deg] hover:rotate-0 max-[761px]:basis-auto max-[761px]:p-2 max-[761px]:pb-3 max-[761px]:nth-[n+5]:hidden ${className}`}
  />
);

const MoreLink = ({ href }) => (
  <div className="hidden justify-center max-[761px]:flex">
    <Cta href={href}>Explore more ↗</Cta>
  </div>
);

/* ------------------------------- facts strip ------------------------------ */

const FACTS = ['CBSE Affiliated', 'Classes IV to XII, co-educational', '22 acres, Selaqui, Dehradun', '24×7 medical assistance'];

const FactsStrip = () => (
  <section aria-label="TIS at a glance" className="overflow-hidden border-b border-[rgba(169,8,45,.14)] max-[761px]:border-0">
    <div className={`${WRAP} max-[761px]:w-full!`}>
      <div className="grid grid-cols-4 max-[901px]:grid-cols-2 max-[761px]:flex max-[761px]:w-max max-[761px]:animate-hn-marquee motion-reduce:animate-none">
        {[...FACTS, ...FACTS].map((fact, i) => (
          <Text
            key={i}
            aria-hidden={i >= FACTS.length}
            className={`flex items-center justify-center gap-2.5 whitespace-nowrap py-[clamp(18px,2vw,28px)] text-[clamp(9px,.72vw,11px)] font-semibold uppercase tracking-[.075em] text-(--red) max-[761px]:px-4 max-[761px]:py-3.5 max-[761px]:text-[10px] ${i >= FACTS.length ? 'hidden! max-[761px]:flex!' : ''}`}
          >
            <i aria-hidden="true" className="size-[7px] rotate-45 bg-(--gold) max-[761px]:size-[5px]" />
            {fact}
          </Text>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------ enquiry forms ----------------------------- */

const FIELDS = [
  { name: 'parent', label: "Parent's name", type: 'text', placeholder: 'Full name', autoComplete: 'name' },
  { name: 'mobile', label: 'Mobile', type: 'tel', placeholder: '+91', autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'name@email.com', autoComplete: 'email' },
  { name: 'class', label: 'Seeking admission to', prompt: 'Select class', options: ['Class IV–V', 'Class VI–VIII', 'Class IX', 'Class XI'] },
  { name: 'state', label: 'State / Country', prompt: 'Select', options: ['Uttarakhand', 'Delhi NCR', 'Uttar Pradesh', 'Outside India'] },
];
const SCHOLAR = ['Boarding', 'Day scholar'];

const Field = ({ field, prefix, className }) => {
  const { name, label, prompt, options, ...input } = field;
  return options ? (
    <select name={name} aria-label={label} required defaultValue="" className={className}>
      <option value="" disabled className="text-(--ink)">
        {prefix ? `${label}: ${prompt}` : prompt}
      </option>
      {options.map((option) => (
        <option key={option} className="text-(--ink)">
          {option}
        </option>
      ))}
    </select>
  ) : (
    <input {...input} name={name} aria-label={label} required className={className} />
  );
};

/* No form endpoint exists yet, so never report a submission as sent */
const useEnquiry = () => {
  const [status, setStatus] = useState('');
  const onSubmit = (event) => {
    event.preventDefault();
    setStatus('This enquiry form is not connected yet. Please contact admissions using WhatsApp.');
  };
  return [status, onSubmit];
};

const FormFooter = ({ status, linkClass = '' }) => (
  <>
    <Text role="status" aria-live="polite" variant="small" className="font-semibold empty:hidden">
      {status}
    </Text>
    <Text variant="small">
      Or message us directly on{' '}
      <a href={WHATSAPP} className={`underline underline-offset-3 ${linkClass}`}>
        WhatsApp
      </a>{' '}
      at +91-9837983791
    </Text>
  </>
);

const SUBMIT = `min-h-[52px] min-w-[252px] px-8 text-[11px] font-semibold uppercase tracking-[.1em] hover:opacity-90 max-[761px]:w-full ${NOTCH_IN}`;

const PHONE = 'tel:+919837983791';
const MAIL = 'mailto:info@tis.edu.in';
const WHATSAPP = 'https://wa.me/919837983791';
const ADDRESS = 'Dhoolkot, P.O. Selaqui, Chakrata Road, Dehradun – 248011, Uttarakhand';

const CONTACTS = [
  { icon: FiPhone, text: 'Admission Helpline No.:', link: '+91-9837983791', href: PHONE },
  { icon: FiMail, link: 'info@tis.edu.in', href: MAIL },
  { icon: FaWhatsapp, text: 'WhatsApp:', link: '+91-9837983791', href: WHATSAPP },
  { icon: FiMapPin, text: ADDRESS },
];

const HeroEnquiry = () => {
  const [status, onSubmit] = useEnquiry();
  const input =
    'w-full min-w-0 rounded border border-white/34 bg-white/10! px-[15px] py-3 text-[13.5px] text-white placeholder:text-white/75 max-[761px]:min-h-[46px] max-[761px]:text-base';
  return (
    <section aria-label="Contact and enquiry" className={`${WRAP} mb-[clamp(30px,2.5vw,40px)] mt-4 max-[761px]:mb-8 max-[761px]:mt-3`}>
      <div
        data-reveal
        className={`${REVEAL} grid -rotate-[.4deg] grid-cols-[360px_1fr] overflow-hidden rounded-md border-8 border-(--paper) bg-(--paper) shadow-[0_24px_60px_rgba(112,5,30,.2)] hover:rotate-0 max-[1051px]:grid-cols-1 max-[801px]:rotate-0 max-[761px]:border-[5px]`}
      >
        <div className="px-8 pb-8 pt-[38px] max-[761px]:px-[18px] max-[761px]:pb-5 max-[761px]:pt-[22px]">
          <Text as="h3" variant="subtitle" className="mb-4 text-(--red)">
            Contact Us.
          </Text>
          {CONTACTS.map(({ icon: Icon, text, link, href }) => (
            <div key={text || link} className="flex gap-3 border-b border-[rgba(32,33,30,.1)] py-3.5 text-[14px] last:border-0">
              <Icon aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-(--red)" />
              <Text>
                {text}{' '}
                {link && (
                  <a href={href} className="font-semibold hover:text-(--red)">
                    {link}
                  </a>
                )}
              </Text>
            </div>
          ))}
        </div>
        <form onSubmit={onSubmit} className="bg-(--red) px-10 pb-8 pt-9 text-white max-[761px]:px-[18px] max-[761px]:pb-[22px] max-[761px]:pt-6">
          <Text as="h3" variant="subtitle" className="mb-5 w-fit border-b-2 border-(--gold) pb-2 text-[34px]! max-[761px]:text-[26px]!">
            Let’s Talk Admissions
          </Text>
          <div className="grid grid-cols-3 gap-3 max-[901px]:grid-cols-2 max-[761px]:grid-cols-1">
            {FIELDS.map((field) => (
              <Field key={field.name} field={field} prefix className={input} />
            ))}
            <select name="type" aria-label="Boarding or day scholar" required className={input}>
              {SCHOLAR.map((option) => (
                <option key={option} className="text-(--ink)">
                  {option}
                </option>
              ))}
            </select>
          </div>
          <label className="my-4 flex items-start gap-2.5 text-xs leading-normal">
            <input type="checkbox" name="consent" value="yes" required className="mt-0.5 accent-(--gold)" />I agree to receive information regarding my submitted application by signing up on Tulas International School, Dehradun
          </label>
          <div className="flex flex-col items-start gap-3">
            <Button type="submit" className={`bg-(--paper) text-(--red) ${SUBMIT}`}>
              Request a call back ↗
            </Button>
            <FormFooter status={status} />
          </div>
        </form>
      </div>
    </section>
  );
};

/* --------------------------------- welcome -------------------------------- */

const WELCOME_ART = '/home-new/welcome-campus-watercolor.webp';

const Welcome = () => {
  const runway = useRef(null);
  const section = useRef(null);
  const art = useRef(null);
  const splash = useRef(null);
  const mini = useRef(null);
  const smooth = useRef(0);

  useScrollFrame(() => {
    const run = runway.current;
    if (!run) return false;
    const vh = window.innerHeight;
    const phone = isPhone();
    run.style.height = window.innerWidth >= 901 ? `${section.current.offsetHeight + vh * 0.08}px` : '';

    const top = run.getBoundingClientRect().top;
    const span = phone ? vh * 0.96 - vh * 0.02 : vh * 0.96 - 92 + vh * 0.08 * 0.92;
    const target = clamp((vh * 0.96 - top) / span);
    const reduce = reducedMotion();
    smooth.current = reduce ? 1 : smooth.current + (target - smooth.current) * 0.06;
    if (Math.abs(target - smooth.current) < 0.001) smooth.current = reduce ? 1 : target;
    const p = smooth.current;
    const part = (from, to) => ease(clamp((p - from) / (to - from)));

    section.current.querySelectorAll('[data-drop]').forEach((el) => {
      const [from, to] = el.dataset.drop.split(',').map(Number);
      const k = clamp((p - from) / (to - from));
      const e = ease(k);
      el.style.opacity = Math.min(1, k * 4);
      el.style.translate = `0 ${-28 * (1 - e)}px`;
      el.style.rotate = `${-0.8 * (1 - e)}deg`;
    });
    section.current.querySelector('[data-phrase]').toggleAttribute('data-on', p > 0.19);
    section.current.querySelector('[data-link]').toggleAttribute('data-on', p > 0.47);

    const box = art.current;
    if (window.innerWidth > 900) {
      const left = box.parentElement.getBoundingClientRect().left;
      box.style.width = `${Math.max(300, (window.innerWidth - left) * 1.16 + window.innerWidth * 0.035)}px`;
    } else box.style.removeProperty('width');
    box.style.translate = `0 ${-p * (phone ? 54 : 118)}px`;
    box.style.scale = String(1.015 + p * (phone ? 0.022 : 0.035));
    splash.current.reveal(reduce ? 1 : part(0.06, 0.8));
    mini.current.reveal(reduce ? 1 : part(0.22, 0.78));
    return Math.abs(target - p) >= 0.001;
  });

  return (
    <div ref={runway} id="welcome">
      <section
        ref={section}
        className="overflow-x-clip pb-5 pt-[clamp(28px,2.5vw,38px)] min-[901px]:sticky min-[901px]:top-[92px] min-[901px]:pt-[clamp(0px,.7vw,10px)] max-[901px]:pb-3.5 max-[761px]:pb-[26px] max-[761px]:pt-[clamp(76px,18vw,92px)]"
      >
        <div className={`${WRAP} relative grid grid-cols-[46%_1fr] [grid-template-areas:'title_title''copy_art'] max-[761px]:block max-[761px]:text-center`}>
          <header className="[grid-area:title]">
            <Text variant="subtitle" data-drop="0,0.32" className="text-[clamp(24px,2.45vw,46px)]! text-(--red)">
              Welcome to
            </Text>
            <Text as="h2" variant="title" data-drop="0.03,0.38" className="text-[clamp(30px,3.2vw,60px)]! tracking-[.05em]! text-(--red)">
              Tulas International School
            </Text>
          </header>
          <div className="relative z-[2] mt-6 [grid-area:copy]">
            <Text data-drop="0.1,0.46" className="text-[clamp(15px,1.18vw,22px)] leading-[1.45]">
              <span data-phrase className="border-b-2 border-transparent font-semibold transition-colors duration-500 data-on:border-(--gold)">
                The Modern Gurukul
              </span>
              , where timeless Indian values meet modern learning, and every child is encouraged to think independently, discover their strengths and grow with confidence. Since 2013, students from Classes IV to XII have learned and lived together on our campus in the foothills of Dehradun.
            </Text>
            <LinkButton
              data-link
              href={`${SITE}/about-tis/about-management/`}
              className="mt-6 translate-y-2 border-b-2 border-(--red) pb-1 text-sm font-semibold opacity-0 data-on:translate-y-0 data-on:opacity-100"
              useImage="right"
            >
              Meet the School Leadership
            </LinkButton>
          </div>
          <div className="relative [grid-area:art]">
            <div ref={art} className="-ml-[6.5vw] -mt-[6vw] w-[min(72vw,1500px)] max-[761px]:-ml-[10%] max-[761px]:mt-0 max-[761px]:w-[min(120%,500px)]">
              <Splash ref={splash} image={WELCOME_ART} width={1058} height={599} freq="0.02 0.026" seed={7} scale={55} radius={700} className="block h-auto w-full" />
            </div>
          </div>
          <div className="pointer-events-none absolute left-[calc(50%-50vw)] top-[clamp(444px,35vw,530px)] w-[clamp(300px,36vw,560px)] max-[761px]:hidden">
            <Splash ref={mini} image={WELCOME_ART} width={1058} height={599} freq="0.023 0.029" seed={11} scale={58} radius={700} className="block h-auto w-full opacity-60" />
          </div>
        </div>
      </section>
    </div>
  );
};

/* -------------------------------- rankings -------------------------------- */

const INDIA_TODAY = { logo: '/home-new/india-today-logo.png', brand: 'India Today' };
const RANKINGS = [
  { rank: 4, place: 'In India', ...INDIA_TODAY },
  { rank: 1, place: 'In North India', logo: '/home-new/outlook-logo.png', brand: 'Outlook' },
  { rank: 2, place: 'In Uttarakhand', ...INDIA_TODAY },
  { rank: 1, place: 'In Dehradun', ...INDIA_TODAY },
];

const Rankings = () => (
  <section aria-label="Tulas International School rankings" className="relative isolate overflow-hidden pb-[clamp(34px,4.2vw,58px)] pt-[clamp(18px,1.5vw,24px)] text-center max-[761px]:pb-8">
    <span aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-full w-[min(1100px,110vw)] animate-hn-blob rounded-full bg-[radial-gradient(closest-side,rgba(169,8,45,.09),transparent)] motion-reduce:animate-none" />
    <div className={WRAP}>
      <Text as="h2" variant="title" data-reveal className={`${REVEAL} text-[clamp(24px,2.55vw,39px)]! tracking-[.05em]! text-(--red) max-[761px]:text-[clamp(30px,8.2vw,36px)]!`}>
        Among India’s <em>Top Boarding Schools.</em>
      </Text>
      <div className="mt-6 grid grid-cols-4 gap-y-8 max-[921px]:grid-cols-2">
        {RANKINGS.map((item) => (
          <article key={item.place} data-reveal aria-label={`Number ${item.rank} ${item.place.replace('In', 'in')}, ${item.brand} ranking`} className={`${REVEAL} group flex flex-col items-center`}>
            <div className="relative aspect-square w-[clamp(154px,14.8vw,192px)] max-[921px]:w-[clamp(142px,22vw,178px)] max-[481px]:w-[clamp(118px,38vw,150px)]">
              <Image src="/home-new/tis-ranking-laurel.svg" alt="" aria-hidden="true" fill className="object-contain" />
              <span className="absolute inset-x-0 top-[23%] text-[11px] font-semibold uppercase tracking-[.1em] text-(--red)">Ranked</span>
              <Text as="strong" variant="display" className="absolute inset-0 grid place-items-center text-[clamp(46px,5.2vw,70px)]! font-normal text-(--red)">
                #{item.rank}
              </Text>
            </div>
            <Text as="h3" variant="cardTitle" className="mt-2 text-[clamp(18px,1.55vw,23px)]! uppercase">
              {item.place}
            </Text>
            <Image src={item.logo} alt={item.brand} width={156} height={34} className="mt-2 h-[17px] w-[clamp(96px,7.7vw,120px)] object-contain" />
            <i aria-hidden="true" className="mt-3 h-0.5 w-[35px] bg-(--gold) transition-all group-hover:w-[58px] group-hover:bg-(--red)" />
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------- difference ------------------------------- */

const IMG = (name) => `/home-new/${name}.webp`;
/* [stat, stat label, tag, image, title, lead, copy, cta, href] */
const FEATURES = [
  ['24×7', 'Residential Support', 'Boarding Life', IMG('boarding-life'), 'Boarding Life', 'Grow in independence, with people looking out for you.', 'Separate boarding houses, residential mentors and structured routines help students feel supported.', 'See a day at TIS', '#day'],
  ['24×7', 'Medical Care', '24/7 Medical Care', UNSPLASH('photo-1555854877-bab0e564b8d5'), 'Wellbeing & Medical Care', 'Support beyond the classroom.', 'Mentor–mentee guidance, counselling and round-the-clock medical assistance help students navigate everyday challenges.', 'Explore medical care', `${SITE}/boarding-life/facilities/`],
  ['6:1', 'Student–Teacher Ratio', '6:1 Ratio', IMG('feature-02-classroom'), 'Personal Attention', 'Known as an individual. Guided to grow.', 'A 6:1 student–teacher ratio supports closer guidance and individual attention.', 'Discover our approach', `${SITE}/boarding-life/our-house-system/`],
  ['CBSE', 'Curriculum', 'CBSE Curriculum', IMG('academics-lab'), 'Academics', 'Learn by doing. Understand by exploring.', 'Project-based, art-integrated and experiential learning brings the CBSE curriculum to life.', 'Explore the curriculum', `${SITE}/academics/affilation/`],
  ['22 Acres', 'Pollution-Free Campus', '22-Acre Campus', IMG('feature-01-campus'), 'Campus', 'Room to explore. Space to grow.', 'A 22-acre campus in the Doon Valley gives students room to learn, play and discover.', 'Explore the campus', '#tour'],
  ['16+', 'Sports', '16+ Sports', UNSPLASH('photo-1551958219-acbc608c6377'), 'Sports', '16+ sports. More ways to find your game.', 'From football and swimming to tennis, students can build skills, discipline and teamwork.', 'Explore sports', `${SITE}/beyond-academics/sports/`],
  ['OLYMPIADS', 'Competitive Preparation', 'Olympiads & Exam Prep', IMG('feature-04-study-preparation'), 'Academic Enrichment', 'Go beyond the syllabus.', 'Olympiads and competitive-exam preparation help students pursue their academic ambitions.', 'Explore academic opportunities', `${SITE}/academics/pedagogy/`],
  ['INNOVATE', 'Build & Experiment', 'Innovation & Clubs', '', 'Innovation & Clubs', 'Turn curiosity into creation.', 'Digital workstations, clubs and hands-on projects give students space to experiment, build and solve problems.', 'Visit the tinkering lab', `${SITE}/awadh-tinkering-lab/`],
  ['25,000+', 'Books', 'Library & Reading', '', 'Library', '25,000+ books. Countless worlds to explore.', 'A welcoming space to discover ideas, build reading habits and follow curiosity.', 'Explore publications', `${SITE}/academics/publications/`],
  ['MUSIC + ARTS', '', 'Music & Dance', '', 'Music & Dance', 'Find your rhythm. Find your voice.', 'Music, singing and dance invite students to explore performance and creative expression.', 'Discover clubs & societies', `${SITE}/beyond-academics/clubs-and-societies/`],
  ['CREATE', 'Make It Happen', 'Arts & Creativity', '', 'Arts & Creativity', 'Make something only you could imagine.', 'Art, craft and creative pursuits turn ideas into something tangible.', 'Explore celebrations', `${SITE}/events/celebrations/`],
  ['BEYOND THE USUAL', '', 'Specialist Sports', '', 'Distinctive Sports', 'Try something beyond the ordinary.', 'Horse riding and a dedicated shooting range extend the sporting experience.', 'View sports achievements', `${SITE}/about-tis/awards-achievements/`],
  ['5 MEALS', 'Every Day', '5 Vegetarian Meals', IMG('feature-05-dining'), 'Nutrition', 'Five meals. Fuel for the whole day.', 'Five vegetarian meals help keep students nourished through classes, activities and boarding life.', 'Explore dining', `${SITE}/boarding-life/food-and-nutrition/`],
  ['RASTAA', 'Career Counselling', 'Career Guidance', IMG('feature-03-career-guidance'), 'Future Pathways', 'Make choices with a clearer sense of direction.', 'Career counselling helps students explore interests, careers and higher-education options in India and abroad.', 'Explore career guidance', `${SITE}/academics/career-counselling/`],
];

const Feature = ({ data, index }) => {
  const [stat, label, , image, title, lead, copy, cta, href] = data;
  const n = index + 1;
  const flip = n % 2 === 0;
  const [width, aspect] =
    n === 5
      ? ['min-[761px]:max-w-[1160px]', 'min-[761px]:aspect-[16/10]']
      : [
          ['min-[761px]:max-w-[1180px]', 'min-[761px]:aspect-[16/10]'],
          ['min-[761px]:max-w-[1100px]', 'min-[761px]:aspect-[5/4]'],
          ['min-[761px]:max-w-[1060px]', 'min-[761px]:aspect-[4/5]'],
        ][n % 3];
  const cols = n === 5 ? 'min-[761px]:grid-cols-[1.12fr_.88fr]' : flip ? 'min-[761px]:grid-cols-[.88fr_1.02fr]' : 'min-[761px]:grid-cols-[1.02fr_.88fr]';
  const side = n % 4 === 0 ? 'min-[761px]:ml-auto min-[761px]:mr-[2%]' : n % 5 === 0 ? 'min-[761px]:ml-[2%]' : 'min-[761px]:mx-auto';
  const offset = ['max-[761px]:translate-y-[13px]!', 'max-[761px]:translate-y-[5px]!', 'max-[761px]:translate-y-[19px]!', 'max-[761px]:translate-y-0!'][n % 4];
  const size = stat.length <= 4 ? 'text-[clamp(24px,2.15vw,31px)]!' : stat.length <= 8 ? 'text-[clamp(17px,1.6vw,22px)]!' : 'text-[clamp(11px,1.05vw,14px)]!';

  return (
    <article
      data-reveal
      data-feature
      className={`${REVEAL} ${width} ${cols} ${side} ${offset} mb-[clamp(48px,6vw,82px)] grid items-center gap-[clamp(24px,4vw,58px)] max-[761px]:mb-0 max-[761px]:w-[clamp(220px,58vw,255px)] max-[761px]:shrink-0 max-[761px]:grid-cols-1 max-[761px]:content-start max-[761px]:gap-3 max-[761px]:text-center max-[761px]:opacity-100!`}
    >
      <div className={`relative ${flip ? 'min-[761px]:order-2' : ''}`}>
        <ImageSlot
          id={`find-${String(n).padStart(2, '0')}`}
          src={image}
          className={`${aspect} max-[761px]:h-[clamp(138px,22svh,208px)] ${flip ? 'rotate-[.6deg] max-[761px]:rotate-[1.6deg]' : '-rotate-[.6deg] max-[761px]:-rotate-[1.8deg]'} ${SHADOW}`}
        />
        <div
          className={`pointer-events-none absolute right-3 top-0 flex h-[clamp(136px,12.6vw,160px)] w-[clamp(96px,9.2vw,122px)] flex-col items-center justify-center gap-1.5 px-2 pb-5 text-center [clip-path:polygon(0_0,100%_0,100%_100%,50%_86%,0_100%)] max-[761px]:right-[5px] max-[761px]:h-[120px] max-[761px]:w-[86px] ${
            flip ? 'bg-(--red) text-[#fff3d7]' : 'bg-[#fff3d7] text-[#25211d]'
          }`}
        >
          <Text as="strong" variant="cardTitle" className={`font-normal uppercase ${size}`}>
            {stat}
          </Text>
          {label && <span className="text-[clamp(10px,.9vw,12px)] leading-tight">{label}</span>}
        </div>
      </div>
      <div className="flex flex-col items-center text-center">
        <Text as="h3" variant="title" className="text-[clamp(30px,3.2vw,60px)]! text-(--red) max-[761px]:text-[clamp(24px,6.4vw,30px)]!">
          <span className="mr-2 text-[.55em]">{String(n).padStart(2, '0')}.</span>
          {title}
        </Text>
        <Text className="mt-3 whitespace-nowrap text-[clamp(14px,1.12vw,20px)] italic text-(--red) max-[761px]:whitespace-normal">{lead}</Text>
        <Text className="mt-3 text-[clamp(15px,1.18vw,22px)] leading-[1.45] max-[761px]:text-sm">{copy}</Text>
        <Cta href={href} aria-label={title} className="mt-6 max-[761px]:mt-3">
          {cta} ↗
        </Cta>
      </div>
    </article>
  );
};

const Difference = () => {
  const section = useRef(null);
  const title = useRef(null);
  const campus = useRef(null);
  const splash = useRef(null);
  const stage = useRef(null);
  const track = useRef(null);
  const touch = useRef(null);
  const sectionTop = () => section.current.getBoundingClientRect().top + window.scrollY;

  useScrollFrame(() => {
    const el = section.current;
    if (!el) return;
    const vh = window.innerHeight;
    let p;
    if (isPhone()) {
      const max = track.current.scrollWidth - track.current.clientWidth;
      el.style.height = `${stage.current.offsetHeight + max + 180}px`;
      const x = clamp(window.scrollY - sectionTop(), 0, max);
      track.current.style.translate = `${-x}px 0`;
      p = max ? x / max : 1;
      campus.current.style.translate = '';
    } else {
      el.style.height = '';
      track.current.style.translate = '';
      const lead = vh * 0.96 - title.current.getBoundingClientRect().top;
      const rest = Math.max(0, el.getBoundingClientRect().bottom - vh * 0.96);
      p = ease(clamp(lead / (lead + rest || 1)));
      campus.current.style.translate = `0 ${Math.min(56, vh * 0.065) * p}px`;
    }
    splash.current.reveal(reducedMotion() ? 1 : clamp(p * 1.6));
  });

  return (
    <section ref={section} id="difference" className="relative overflow-clip bg-(--paper) pb-[clamp(42px,4.5vw,68px)] pt-[clamp(88px,9vw,132px)] max-[761px]:pb-0 max-[761px]:pt-0">
      <div ref={campus} className="pointer-events-none sticky top-[8vh] z-0 mx-auto -mb-[calc(min(94vw,1320px)*.677)] w-[min(94vw,1320px)] max-[761px]:top-[48svh] max-[761px]:-mb-[70.46vw] max-[761px]:-ml-[27.5vw] max-[761px]:w-[155vw] max-[761px]:opacity-90">
        <Splash ref={splash} image="/home-new/tis-campus-parallax.png" width={1080} height={731} freq="0.02 0.026" seed={7} scale={55} radius={Math.hypot(1080, 731) * 0.62} className="block h-auto w-full" imageClass="opacity-[.38]" />
      </div>
      <div ref={stage} className="relative z-[1] max-[761px]:sticky max-[761px]:top-0 max-[761px]:h-svh max-[761px]:overflow-hidden max-[761px]:pb-[calc(98px+env(safe-area-inset-bottom,0px))] max-[761px]:pt-[clamp(112px,13svh,138px)]">
        <header ref={title} data-reveal className={`${REVEAL} ${WRAP} mb-[clamp(78px,10vw,142px)] text-center max-[761px]:mb-4`}>
          <Text as="h2" variant="display" className="uppercase text-(--red) max-[761px]:text-[clamp(22px,6.4vw,30px)]!">
            14 Things You’ll Find at <em className="normal-case">Tulas International School.</em>
          </Text>
          <Text variant="lead" className="mt-3 text-(--muted)">
            More than a school. A place to learn, explore and grow.
          </Text>
        </header>
        <div
          ref={track}
          className={`${WRAP} max-[761px]:flex max-[761px]:w-full! max-[761px]:touch-pan-y max-[761px]:items-start max-[761px]:gap-[clamp(20px,5vw,28px)] max-[761px]:px-[12vw]`}
          onTouchStart={(event) => (touch.current = event.touches[0])}
          onTouchMove={(event) => {
            const from = touch.current;
            const to = event.touches[0];
            if (!isPhone() || !from) return;
            const dx = from.clientX - to.clientX;
            if (Math.abs(dx) > Math.abs(from.clientY - to.clientY)) window.scrollBy({ top: dx, behavior: 'instant' });
            touch.current = to;
          }}
          onFocus={(event) => {
            const card = event.target.closest('[data-feature]');
            if (isPhone() && card) window.scrollTo({ top: sectionTop() + card.offsetLeft - window.innerWidth * 0.12 });
          }}
        >
          {FEATURES.map((data, index) => (
            <Feature key={data[4]} data={data} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------------------------------- film ---------------------------------- */

const Film = () => (
  <section id="film" className="pb-[clamp(64px,7vw,96px)] pt-[clamp(58px,5.5vw,82px)] text-center max-[761px]:bg-(--dark)">
    <div className={WRAP}>
      <Text as="h2" variant="title" data-reveal className={`${REVEAL} mb-8 text-[clamp(35px,4.5vw,66px)]! text-(--red) max-[761px]:text-(--paper)`}>
        The school, in <em className="max-[761px]:text-(--gold)">fifty seconds.</em>
      </Text>
      <div
        data-reveal
        style={{ backgroundImage: `linear-gradient(135deg,rgba(32,33,30,.10),rgba(32,33,30,.25)),url("${UNSPLASH('photo-1523050854058-8df90110c9f1')}"),url("${WELCOME_ART}")` }}
        className={`${REVEAL} relative grid aspect-[16/8.4] place-items-center overflow-hidden bg-cover bg-center max-[801px]:aspect-[4/3] max-[761px]:aspect-video ${SHADOW}`}
      >
        <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
        <Button type="button" aria-label="Play the school film" className="relative! size-[clamp(64px,7vw,92px)] rounded-full bg-white pl-1 text-2xl text-(--red) hover:scale-105 hover:opacity-100 max-[761px]:bg-(--gold)">
          ▶
        </Button>
        <Text variant="small" className="absolute bottom-4 right-5 uppercase tracking-[.14em] text-white">
          Tulas International School
        </Text>
      </div>
    </div>
  </section>
);

/* ------------------------------- a day at TIS ----------------------------- */

const DAY = [
  ['06:00', 'Wake Up to a New Day', 'Morning routines, breakfast with housemates and a fresh start.', 'photo-1506126613408-eca07ce68773'],
  ['07:30', 'Learn by Asking Questions', 'Lessons blend discussion, practical activities and ideas beyond textbooks.', 'photo-1509062522246-3755977927d7'],
  ['16:00', 'Find What You Love', 'Explore sports, clubs, music and the arts.', 'photo-1526676037777-05a232554f77'],
  ['18:30', 'Study with Support', 'Work on assignments and revision with teachers on hand.', 'photo-1434030216411-0b793f4b4173'],
  ['21:00', 'Dinner, Friends and Downtime', 'Share dinner, catch up with friends and wind down for the night.', 'photo-1540420773420-3366772f4999'],
];

const DayAtTis = () => {
  const [active, setActive] = useState(0);
  const list = useRef(null);
  const frame = useRef(null);

  useScrollFrame(() => {
    const line = isPhone() ? Math.max(window.innerHeight * 0.62, frame.current.getBoundingClientRect().bottom + 34) : window.innerHeight / 2;
    const distances = [...list.current.children].map((el) => {
      const box = el.getBoundingClientRect();
      return Math.abs(box.top + box.height / 2 - line);
    });
    setActive(distances.indexOf(Math.min(...distances)));
  });

  const [time, , , photo] = DAY[active];
  return (
    <section id="day" className="pb-[clamp(72px,8.5vw,120px)] pt-[clamp(62px,6vw,92px)]">
      <div className={WRAP}>
        <Heading variant="display" title="A Day at TIS" intro="From first light to lights out." className="mb-10 max-[761px]:sticky max-[761px]:top-3 max-[761px]:z-[3] max-[761px]:-mx-4 max-[761px]:bg-[#fffdf8] max-[761px]:py-2 max-[761px]:text-center" />
        <div className="grid grid-cols-[1.1fr_1fr] items-start gap-[6vw] max-[801px]:grid-cols-1 max-[761px]:block">
          <div
            ref={frame}
            className={`sticky top-[105px] h-[calc(100vh-150px)] max-h-[650px] -rotate-[1.2deg] bg-(--paper) ${SHADOW} max-[761px]:top-[100px] max-[761px]:z-[2] max-[761px]:mx-auto max-[761px]:h-[clamp(220px,28svh,270px)] max-[761px]:w-[min(100%,430px)]`}
          >
            <div className="absolute inset-x-[18px] bottom-[86px] top-[18px] overflow-hidden max-[761px]:inset-x-2 max-[761px]:bottom-12 max-[761px]:top-2">
              {DAY.map((item, i) => (
                <span key={item[0]} aria-hidden="true" style={{ backgroundImage: `url("${UNSPLASH(item[3])}")` }} className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-0'}`} />
              ))}
            </div>
            <Text variant="display" className="absolute bottom-4 left-5 text-(--red) max-[761px]:bottom-2 max-[761px]:text-[30px]!">
              {time}
            </Text>
          </div>
          <div ref={list}>
            {DAY.map(([at, title, copy], i) => (
              <article
                key={at}
                className={`flex min-h-[52vh] flex-col justify-center border-t border-[rgba(32,33,30,.14)] transition-opacity max-[761px]:min-h-0 max-[761px]:items-center max-[761px]:border-0 max-[761px]:py-12 max-[761px]:text-center max-[761px]:opacity-100 ${i === active ? 'opacity-100' : 'opacity-35'}`}
              >
                <time className="font-medium text-(--red)">{at}</time>
                <Text as="h3" variant="subtitle" className="my-2 text-(--red)">
                  {title}
                </Text>
                <Text variant="body" className="text-[#242521]">
                  {copy}
                </Text>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* --------------------------------- sports --------------------------------- */

const download = (id) => `https://unsplash.com/photos/${id}/download?force=true`;
const photo = (id) => UNSPLASH(id).replace('w=900', 'w=1400');
const SPORTS = [
  ['Cricket', photo('photo-1531415074968-036ba1b575da')],
  ['Football', photo('photo-1551958219-acbc608c6377')],
  ['Basketball', photo('photo-1546519638-68e109498ffc')],
  ['Volleyball', photo('photo-1592656094267-764a45160876')],
  ['Swimming', photo('photo-1530549387789-4c1017266635')],
  ['Lawn Tennis', photo('photo-1595435934249-5df7ed86e1c0')],
  ['Squash', download('vvla8p0hXfc')],
  ['Badminton', photo('photo-1626224583764-f87db24ac4ea')],
  ['Table Tennis', download('JwxatcF2Oec')],
  ['Boxing', download('sJ6az6-T1u8')],
  ['Horse Riding', photo('photo-1553284965-83fd3e82fa5a')],
  ['Shooting', download('jY9mXvA15W0')],
  ['Athletics', photo('photo-1461896836934-ffe607ba8211')],
  ['Yoga', photo('photo-1544367567-0f2fcb009e0b')],
  ['Billiards', photo('photo-1756870238192-40d97ce7fcb7')],
];

const Sports = () => {
  const [active, setActive] = useState(1);
  const [seen, setSeen] = useState([1]);
  const select = (i) => {
    setActive(i);
    setSeen((list) => (list.includes(i) ? list : [...list, i]));
  };
  return (
    <section id="sports" className="grid min-h-[620px] grid-cols-2 bg-(--red) text-(--paper) max-[801px]:grid-cols-1">
      <div className="relative overflow-hidden max-[801px]:min-h-[clamp(240px,68vw,330px)]">
        {seen.map((i) => (
          <span key={i} aria-hidden="true" style={{ backgroundImage: `url("${SPORTS[i][1]}")` }} className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <span className="absolute right-4 top-4 bg-(--paper) px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[.1em] text-(--red)">{SPORTS[active][0]}</span>
      </div>
      <div className="p-[clamp(42px,5.2vw,78px)] max-[761px]:px-5">
        <Text as="h2" variant="display">
          ONE CAMPUS. <em className="block text-[#f6e9d8]">16+ SPORTS.</em>
        </Text>
        <Text variant="body" className="mt-4">
          From first tries to serious competition, students can find their game across fields, courts, the pool and the shooting range.
        </Text>
        <div className="my-6 grid grid-cols-2 gap-x-6">
          {SPORTS.map(([name], i) => (
            <Button
              key={name}
              type="button"
              aria-pressed={i === active}
              onClick={() => select(i)}
              onMouseEnter={() => select(i)}
              onFocus={() => select(i)}
              className={`justify-start! gap-3! border-b py-2 text-left text-sm hover:opacity-100 ${i === active ? 'border-(--gold) text-(--gold)' : 'border-white/28'}`}
            >
              <b className="w-6 text-[11px] font-medium">{String(i + 1).padStart(2, '0')}</b>
              {name}
            </Button>
          ))}
          <Text variant="small" className="py-2">
            <b className="mr-3">+</b>& more
          </Text>
        </div>
        <Cta tone="paper" href={`${SITE}/beyond-academics/sports/`} aria-label="Explore sports at Tulas International School">
          Explore sports ↗
        </Cta>
      </div>
    </section>
  );
};

/* ---------------------------- events and awards --------------------------- */

const EVENTS = [
  ['Annual Sports Day', 'Relive the Action', 'https://garhwalpost.in/tulas-international-school-hosts-11th-annual-sports-day/', 'photo-1526676037777-05a232554f77'],
  ['Confluence: Annual Cultural Fest', 'Explore the Fest', `${SITE}/events/confluence/`, 'photo-1501386761578-eac5c94b800a'],
  ['Founder’s Day', 'Discover the Tradition', `${SITE}/events/founders-day/`, 'photo-1529390079861-591de354faf5'],
  ['38th National Games Torch Relay', 'See the Highlights', `${SITE}/events/national-games/`, 'photo-1551958219-acbc608c6377'],
  ['Inter-House Folk Dance Competition', 'Watch the Performances', `${SITE}/events/celebrations/`, 'photo-1504609813442-a8924e83f76e'],
  ['Ashirwad Ceremony', 'Discover the Ceremony', `${SITE}/events/celebrations/`, 'photo-1511632765486-a01980e01a18'],
];

const Events = () => (
  <section id="campus" aria-labelledby="events-heading" className="py-[clamp(64px,7vw,96px)] text-center">
    <div className={WRAP}>
      <Text as="h2" id="events-heading" variant="title" className="text-(--red)">
        EVENTS AT TIS
      </Text>
      <Text variant="lead" className="mt-3 text-(--red)">
        A year of performances, traditions, competition and community.
      </Text>
    </div>
    <Rail>
      {EVENTS.map(([title, cta, href, image], i) => (
        <RailCard key={title}>
          <span aria-hidden="true" style={{ backgroundImage: `url("${UNSPLASH(image)}")` }} className="block aspect-[16/10] bg-cover bg-center max-[761px]:aspect-[4/3]" />
          <Text variant="cardTitle" className="my-4 flex-1 text-(--red) max-[761px]:my-2 max-[761px]:text-sm!">
            <b className="mr-2 font-normal max-[761px]:hidden">{String(i + 1).padStart(2, '0')}</b> {title}
          </Text>
          <Cta href={href} className="self-center max-[761px]:hidden!">
            {cta} ↗
          </Cta>
        </RailCard>
      ))}
    </Rail>
    <MoreLink href={`${SITE}/events/`} />
  </section>
);

const AWARDS = [
  ['Education Today', 'Top 10 Best Boarding School of India', 'Awarded by Education Today in its nationwide ranking.', 'View Recognition'],
  ['Golden Star Awards', 'Best Boarding School in Uttarakhand', 'Presented by Kirron Kher, Member of Parliament.', 'View Recognition'],
  ['Discover Uttarakhand', 'Uttarakhand Icon Awards', 'Presented to Tulas International for educational excellence.', 'Discover the Award'],
];
const AWARDS_URL = `${SITE}/about-tis/awards-achievements/`;

const SlotCard = ({ id, tag, title, copy, children }) => (
  <RailCard className="px-3.5!">
    <ImageSlot id={id} tag={tag} className="aspect-[16/10] max-[761px]:aspect-[4/3] max-[761px]:[&>span]:max-w-full" />
    <Text as="h3" variant="cardTitle" className="mt-4 text-(--red) max-[761px]:mt-2 max-[761px]:text-sm!">
      {title}
    </Text>
    <Text variant="small" className="mt-2 flex-1 max-[761px]:text-[11px]!">
      {copy}
    </Text>
    {children}
  </RailCard>
);

const Awards = () => (
  <section id="awards" className="py-[clamp(58px,6.5vw,88px)] text-center">
    <Heading variant="display" title={<>Recognised for <em>Excellence.</em></>} intro="Recognition for the education, care and opportunities we provide." introClass="whitespace-nowrap text-(--red) max-[701px]:whitespace-normal" className={WRAP} />
    <Rail>
      <RailCard className="items-center justify-center bg-(--red)! pb-10! text-(--paper) [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-22px),0_100%)]">
        <span className="border border-(--gold) px-3 py-1 text-[11px] uppercase tracking-[.12em] text-(--gold)">Careers360 · 2024</span>
        <Text as="strong" variant="display" className="my-3 text-[clamp(48px,6vw,84px)]! font-normal max-[761px]:text-[34px]!">
          AAAA+
        </Text>
        <i aria-hidden="true" className="h-px w-16 bg-(--gold)" />
        <Text as="h3" variant="cardTitle" className="mt-4 max-[761px]:text-sm!">
          Residential School Rating
        </Text>
        <Text variant="small" className="mt-2 max-[761px]:text-[11px]!">
          Careers360 rating for residential schools, 2024.
        </Text>
      </RailCard>
      {AWARDS.map(([tag, title, copy, cta], i) => (
        <SlotCard key={tag} id={`award-${i + 1}`} tag={tag} title={title} copy={copy}>
          <Cta href={AWARDS_URL} className="mt-4 self-center max-[761px]:hidden!">
            {cta} ↗
          </Cta>
        </SlotCard>
      ))}
    </Rail>
    <MoreLink href={AWARDS_URL} />
  </section>
);

/* ----------------------------- voices and guests -------------------------- */

const VOICES = [
  ['Tulas has helped Krishna grow through academics, sports and extracurricular activities.', 'Namita Agarwal', 'Mother of Krishna Agarwal', IMG('feature-03-career-guidance')],
  ['I’m grateful to the management and teachers for taking such good care of my son.', 'Tashi Tsering', 'Father of Jigmet Skaldon', IMG('boarding-life')],
  ['The staff are supportive and cooperative. Our son always speaks highly of the school.', 'Sandeep Kumar', 'Father of Aryan', IMG('feature-02-classroom')],
  ['TIS gives children excellent exposure and a well-planned academic experience.', 'Suresh Kumar', 'Father of Aditya Kumar', IMG('academics-lab')],
  ['It has been a wonderful journey for my daughter. The boarding facilities are excellent.', 'Ashu Arora', 'Mother of Manisha Changrani', IMG('feature-04-study-preparation')],
  ['We’re happy with the education, sports and recreational facilities at TIS.', 'Gulabdas Gupta', 'Father of Annika Gulabdas Gupta', IMG('feature-01-campus')],
];

const Voices = () => (
  <section id="voices" className="bg-(--paper) py-[clamp(64px,7vw,108px)]">
    <div className={WRAP}>
      <Heading variant="display" title="What Families Say About TIS." intro="Hear from parents about the learning, care and community their children experience at TIS." className="mb-10 text-center" />
      <div className="grid grid-cols-3 gap-[clamp(18px,2.4vw,32px)] max-[1001px]:grid-cols-2 max-[761px]:flex max-[761px]:snap-x max-[761px]:snap-mandatory max-[761px]:gap-3 max-[761px]:overflow-x-auto max-[761px]:pb-4">
        {VOICES.map(([quote, name, relation, fallback], i) => (
          <figure key={name} data-reveal className={`${REVEAL} flex flex-col border border-[rgba(169,8,45,.16)] bg-(--paper) p-3 ${SHADOW} odd:-rotate-[.9deg] even:rotate-[.9deg] max-[761px]:basis-[calc(50%-6px)] max-[761px]:shrink-0 max-[761px]:snap-start`}>
            <ImageSlot id={`voice-${i + 1}`} fallback={fallback} className="aspect-[16/10] max-[761px]:aspect-[4/3]" />
            <span aria-hidden="true" className="mt-2 text-[44px] leading-none text-(--red)">“</span>
            <Text as="blockquote" variant="body" className="flex-1 font-serif italic max-[761px]:text-[13px]!">
              {quote}
            </Text>
            <figcaption className="mt-4 text-sm font-semibold uppercase text-(--red) max-[761px]:text-[11px]">
              {name} <span className="block font-serif font-normal normal-case italic text-(--muted)">{relation}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

const GUESTS = [
  ['Basketball', 'Vishesh Bhriguvanshi', 'Indian basketball captain and 2008 Asian Beach Games gold medallist.'],
  ['Shooting', 'Prakashi & Chandro Tomar', 'The Shooter Dadis, celebrated national shooting medallists.'],
  ['Archery', 'Abhishek Verma', 'Arjuna Awardee and Asian Games gold medallist in archery.'],
  ['Archery', 'Aditi Gopichand Swami', 'Arjuna Awardee and world champion in compound archery.'],
];

const Guests = () => (
  <section id="guests" className="py-[clamp(64px,7vw,108px)] text-center">
    <header data-reveal className={`${REVEAL} ${WRAP}`}>
      <Text variant="small" className="mb-2 font-serif uppercase tracking-[.14em] text-(--muted)">
        Influential personalities on campus
      </Text>
      <Text as="h2" variant="title" className="text-(--red)">
        Great People. Lasting Inspiration.
      </Text>
      <Text variant="lead" className="mx-auto mt-3 max-w-3xl text-(--muted)">
        From sporting champions to cultural icons, the guests who visit TIS bring students face-to-face with remarkable journeys.
      </Text>
    </header>
    <Rail>
      {GUESTS.map(([tag, name, copy], i) => (
        <SlotCard key={name} id={`guest-${i + 1}`} tag={tag} title={name} copy={copy} />
      ))}
    </Rail>
  </section>
);

/* ----------------------------- global pathways ---------------------------- */

const PARTNERS = [
  ['trinity-college-london.png', 'Trinity College London', 'Speech, drama & music'],
  ['inseec-u.png', 'INSEEC Business School', 'France · Higher education'],
  ['highlands-islands.png', 'University of the Highlands and Islands', 'Scotland, UK'],
  ['aaoa.jpg', 'Asian Academy of Aeronautics', 'Aviation & aerospace'],
  ['autonoma-chile.png', 'Universidad Autónoma de Chile', 'Research & exchange'],
  ['andorra.jpg', 'Universitat d’Andorra', 'European partner link'],
];
const DESTINATIONS = ['University of Texas · USA', 'University of Swansea · UK', 'Nova Scotia College · Canada', 'Canberra Business College · Australia', 'Middlesex University · Dubai', 'Karaganda Medical University'];
const PATHWAY_CARD = 'border border-[rgba(169,8,45,.18)] border-t-[3px] border-t-(--red) bg-(--paper) p-[clamp(26px,3.4vw,48px)]';

const GlobalPathways = () => (
  <section id="global" className="bg-(--cream) py-[clamp(64px,7vw,108px)] max-[761px]:py-12">
    <div className={WRAP}>
      <Heading title="A World of Opportunity." intro="Global university links, cultural experiences and language learning help students explore opportunities beyond borders." introClass="mx-auto max-w-3xl text-(--red)" className="text-center" />
      <div className="my-8 flex justify-center gap-12 text-center">
        {[['12+', 'Global collaborations'], ['3+', 'Foreign languages']].map(([value, label]) => (
          <div key={label}>
            <Text as="strong" variant="display" className="block font-normal text-(--red)">
              {value}
            </Text>
            <Text variant="small">{label}</Text>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[1.15fr_minmax(300px,.85fr)] gap-6 max-[761px]:grid-cols-1">
        <article data-reveal className={`${REVEAL} ${PATHWAY_CARD}`}>
          <Text as="h3" variant="subtitle" className="text-(--red)">
            Global University Partnerships
          </Text>
          <Text variant="body" className="mt-2">
            Academic links that broaden learning and open doors to new opportunities.
          </Text>
          <ul className="mt-6 grid grid-cols-2 gap-4 max-[901px]:grid-cols-1">
            {PARTNERS.map(([file, name, note]) => (
              <li key={name} className="flex items-center gap-3">
                <span className="grid h-12 w-[104px] shrink-0 place-items-center bg-white px-1">
                  <Image src={`/home-new/university-${file}`} alt={`${name} logo`} width={104} height={48} className={`w-full object-contain ${file === 'aaoa.jpg' ? 'h-[52px]' : 'h-12'}`} />
                </span>
                <span className="text-sm font-semibold leading-snug">
                  {name}
                  <small className="block font-normal text-(--muted)">{note}</small>
                </span>
              </li>
            ))}
          </ul>
        </article>
        <article data-reveal className={`${REVEAL} ${PATHWAY_CARD} flex flex-col items-start`}>
          <Text as="h3" variant="subtitle" className="text-(--red)">
            Think Beyond Borders
          </Text>
          <Text variant="body" className="mt-2">
            Explore higher education pathways across Europe, North America, Australia and the Middle East.
          </Text>
          <ul className="my-5 flex flex-wrap gap-2">
            {DESTINATIONS.map((place) => (
              <li key={place} className="border border-[rgba(169,8,45,.18)] px-3 py-1.5 text-xs">
                {place}
              </li>
            ))}
          </ul>
          <LinkButton href="#enquire" className="text-xs font-semibold uppercase tracking-[.1em] text-(--red) underline underline-offset-4">
            Explore study pathways ↗
          </LinkButton>
          <Text variant="small" className="mt-6 border-l-4 border-(--gold) bg-(--cream) p-4">
            Preparation for DELE (Spanish), JLPT (Japanese) and TOEFL.
          </Text>
        </article>
      </div>
    </div>
  </section>
);

/* ------------------------------ tour and strip ---------------------------- */

const Tour = () => {
  const section = useRef(null);
  const art = useRef(null);
  const splash = useRef(null);
  useScrollFrame(() => {
    const vh = window.innerHeight;
    const box = section.current.getBoundingClientRect();
    const p = clamp((vh - box.top) / (vh * 0.5 + box.height * 0.5));
    art.current.style.translate = `0 ${(0.5 - p) * Math.min(34, vh * 0.045)}px`;
    splash.current.reveal(reducedMotion() ? 1 : ease(p));
  });
  return (
    <section ref={section} id="tour" className="relative isolate grid min-h-[clamp(500px,48vw,680px)] place-items-center overflow-hidden py-[clamp(84px,9vw,140px)] text-center">
      <div ref={art} className="absolute -inset-y-10 inset-x-0 -z-20">
        <Splash ref={splash} image={WELCOME_ART} width={1058} height={599} freq="0.025 0.035" octaves={2} seed={17} scale={34} radius={Math.hypot(1058, 599) * 0.72} fit="xMidYMid slice" className="size-full opacity-[.78]" />
      </div>
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-[rgba(255,253,248,.8)] via-[rgba(255,253,248,.7)] to-[rgba(255,253,248,.84)]" />
      <div data-reveal className={`${REVEAL} ${WRAP} flex flex-col items-center`}>
        <Text as="h2" variant="title" className="text-(--red)">
          Explore TIS, from anywhere.
        </Text>
        <Text variant="lead" className="mb-7 mt-4 max-w-2xl text-(--red)">
          Take a closer look at our classrooms, labs, boarding houses and sports facilities.
        </Text>
        <Cta href="#enquire" className="-rotate-[.35deg]">
          Ask About a Virtual Tour ↗
        </Cta>
      </div>
    </section>
  );
};

const WaStrip = () => (
  <section aria-label="Prospectus on WhatsApp" className="bg-(--red) py-11 text-white">
    <div className={`${WRAP} flex items-center justify-between gap-6 max-[761px]:flex-col max-[761px]:text-center`}>
      <div>
        <Text as="h2" variant="subtitle" className="text-[clamp(22px,2.7vw,40px)]!">
          Planning for 2026–27?
        </Text>
        <Text variant="body" className="mt-1">
          Get the prospectus, class availability and fee details on WhatsApp.
        </Text>
      </div>
      <Cta tone="paper" href={WHATSAPP} className="shrink-0 text-(--ink)!">
        Get prospectus on WhatsApp ↗
      </Cta>
    </div>
  </section>
);

/* ----------------------------------- faq ---------------------------------- */

const FAQS = [
  ['How is student wellbeing supported?', 'Every student has a dedicated mentor, access to professional counselling and 24/7 on-campus medical assistance.'],
  ['How does TIS balance academics and activities?', 'A structured school day brings together CBSE lessons, practical learning, clubs and sports. Ask admissions for the current timetable.'],
  ['What does boarding include?', 'Boarding includes separate residential houses for boys and girls, five vegetarian meals, laundry, housekeeping and evening prep. Ask admissions to confirm current inclusions.'],
  ['Which classes can apply?', 'Admissions are open for Classes IV–XII, subject to current class availability.'],
  ['How can we understand the full cost?', 'Request the current fee schedule from admissions to review tuition, boarding, dining and other applicable charges.'],
];

const Faq = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-(--cream) py-[clamp(64px,7vw,108px)]">
      <div className={`${WRAP} grid grid-cols-[1fr_1.35fr] items-start gap-[7vw] max-[801px]:grid-cols-1`}>
        <div data-reveal className={`${REVEAL} flex flex-col items-start`}>
          <Text as="h2" variant="display" className="text-(--red)">
            Choosing a Boarding School? Start Here.
          </Text>
          <Text variant="lead" className="my-5">
            Get clear answers about student wellbeing, academics, boarding and fees.
          </Text>
          <Cta href="#enquire">Talk to admissions ↗</Cta>
        </div>
        <div>
          {FAQS.map(([question, answer], i) => (
            <div key={question} className="border-b border-[rgba(169,8,45,.22)]">
              <Button
                type="button"
                aria-expanded={open === i}
                aria-controls={`faq${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex! w-full justify-between! gap-4! py-6 text-left text-(--red) hover:opacity-100 max-[761px]:py-[18px]"
              >
                <Text as="span" variant="cardTitle" className="text-[clamp(17px,1.5vw,22px)]!">
                  {question}
                </Text>
                <span aria-hidden="true" className="text-2xl">{open === i ? '−' : '+'}</span>
              </Button>
              <Text id={`faq${i}`} variant="body" hidden={open !== i} className="pb-6">
                {answer}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* --------------------------------- enquire -------------------------------- */

const Enquire = () => {
  const [status, onSubmit] = useEnquiry();
  const [scholar, setScholar] = useState(SCHOLAR[0]);
  const label = 'flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-[.06em] text-(--red)';
  const input = 'w-full min-w-0 border border-[rgba(32,33,30,.2)] bg-white px-3 py-3 text-sm font-normal normal-case tracking-normal text-(--ink) max-[761px]:text-base';
  return (
    <section id="enquire" className="bg-(--red) py-[clamp(72px,8.5vw,120px)] text-white max-[761px]:pb-14 max-[761px]:pt-[58px]">
      <div className={`${WRAP} grid grid-cols-2 items-start gap-[6vw] max-[761px]:grid-cols-1 max-[761px]:gap-10`}>
        <div data-reveal className={REVEAL}>
          <Text as="h2" variant="title">
            Come See TIS for Yourself.
          </Text>
          <Text variant="lead" className="my-6">
            Tell us about your child. Our admissions team will guide you through class availability, boarding and fees.
          </Text>
          <small className="mt-5 block text-xs uppercase tracking-[.1em] text-(--gold)">Admissions helpline</small>
          <a href={PHONE} className="font-serif text-[28px] hover:text-(--gold)">
            +91-9837983791
          </a>
          <small className="mt-5 block text-xs uppercase tracking-[.1em] text-(--gold)">Email</small>
          <a href={MAIL} className="font-serif text-[28px] hover:text-(--gold)">
            info@tis.edu.in
          </a>
          <small className="mt-5 block text-xs uppercase tracking-[.1em] text-(--gold)">Visit</small>
          <Text variant="body">{ADDRESS}</Text>
        </div>
        <form onSubmit={onSubmit} className="flex rotate-[1.4deg] flex-col gap-4 bg-(--paper) p-[38px] text-(--ink) shadow-[0_28px_60px_rgba(0,0,0,.28)] transition-[rotate] hover:rotate-0 max-[761px]:rotate-0 max-[761px]:px-[18px] max-[761px]:py-6">
          {FIELDS.map((field) => (
            <label key={field.name} className={label}>
              {field.label}
              <Field field={field} className={input} />
            </label>
          ))}
          <fieldset>
            <legend className={`${label} mb-1.5`}>Boarding / Day scholar</legend>
            <input type="hidden" name="type" value={scholar} />
            <div className="grid grid-cols-2 gap-2">
              {SCHOLAR.map((option) => (
                <Button key={option} type="button" aria-pressed={scholar === option} onClick={() => setScholar(option)} className={`border border-(--ink) py-2.5 text-sm ${scholar === option ? 'bg-(--ink) text-white' : ''}`}>
                  {option}
                </Button>
              ))}
            </div>
          </fieldset>
          <Button type="submit" className={`self-start bg-(--red) text-white ${SUBMIT}`}>
            Request a call back ↗
          </Button>
          <FormFooter status={status} linkClass="text-(--red)" />
        </form>
      </div>
    </section>
  );
};

/* --------------------------------- footer --------------------------------- */

const EXPLORE = [
  ['About', '#welcome'],
  ['The Difference', '#difference'],
  ['Boarding', '#day'],
  ['Sports', '#sports'],
  ['Global Alliances', '#global'],
  ['Admission procedure', '#enquire'],
  ['Fee structure', '#enquire'],
  ['FAQs', '#faq'],
  ['Mandatory disclosure', `${SITE}/cbse-documents/`],
];
const FOOT_CARD = 'bg-(--cream) px-9 py-[42px] text-(--red) max-[761px]:px-6 max-[761px]:py-8';

const Footer = () => (
  <footer id="footer" className="bg-[#1d1c1a] pb-6 pt-[85px] text-(--cream) max-[761px]:pt-[58px]">
    <div className={WRAP}>
      <div className="mb-[55px] grid grid-cols-[1fr_1.1fr_1.1fr] items-center gap-[38px] max-[1051px]:grid-cols-1">
        <div className="flex flex-col items-center gap-4 text-center">
          <Image src="/home-new/tis-logo.png" alt="Tulas International School logo" width={1500} height={1784} className="h-auto max-h-[190px] w-[clamp(190px,19vw,290px)] object-contain" />
          <Text variant="small">The Modern Gurukul · CBSE affiliation no. 3530370 · Co-educational · Dehradun</Text>
        </div>
        <div className={`${FOOT_CARD} -rotate-[2.2deg]`}>
          <Text as="h4" variant="subtitle" className="mb-4">
            Contact
          </Text>
          <Text variant="body">
            <strong>Admissions helpline:</strong> <a href={PHONE}>+91-9837983791</a>
            <br />
            <strong>Email:</strong> <a href={MAIL}>info@tis.edu.in</a>
          </Text>
          <Text variant="body" className="mt-4">
            {ADDRESS}
          </Text>
        </div>
        <nav aria-label="Footer" className={`${FOOT_CARD} rotate-[1.8deg]`}>
          <Text as="h4" variant="subtitle" className="mb-4">
            Explore
          </Text>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-2 text-sm">
            {EXPLORE.map(([text, href]) => (
              <li key={text}>
                <a href={href} className="hover:underline">
                  {text} →
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="flex flex-wrap justify-between gap-3 border-t border-white/20 pt-[22px] text-[12.5px] opacity-85">
        <span>© Tulas International School</span>
        <span>Concept design. Photos to be updated.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </div>
  </footer>
);

const FloatingCta = () => (
  <div className="fixed bottom-[18px] right-[18px] z-[80] flex max-[761px]:inset-x-0 max-[761px]:bottom-0">
    {[
      ['Enquire / apply ↗', '#enquire', 'bg-(--red) text-white [clip-path:polygon(12%_0,100%_0,100%_100%,12%_100%,0_50%)]'],
      ['WhatsApp ↗', WHATSAPP, 'bg-(--teal) text-(--ink) [clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]'],
    ].map(([text, href, tone]) => (
      <LinkButton key={href} href={href} className={`min-h-11 min-w-[150px] px-6 text-xs font-semibold uppercase tracking-[.06em] max-[761px]:h-[54px] max-[761px]:flex-1 max-[761px]:[clip-path:none] ${tone}`}>
        {text}
      </LinkButton>
    ))}
  </div>
);
