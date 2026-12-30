"use client";

import {
  Fragment,
  useEffect,
  useImperativeHandle,
  useId,
  useRef,
  useState,
} from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

import { Button, LinkButton } from "@/components/common/Button";
import Reveal from "@/components/common/animation/Reveal";
import { Container } from "@/components/common/container";
import FadeUp from "@/components/common/FadeUp";
import Image from "@/components/common/Image";
import { Text } from "@/components/common/Text";
import Header from "@/components/layout/header";
import { MoveDown } from "lucide-react";

import { ImageSlot, SecHeader, SecHeader2, ThingFeature } from "./component";

export default function HomeNew() {
  /* Smooth anchor scrolling that clears the sticky header */
  useEffect(() => {
    const { style } = document.documentElement;
    const previous = [style.scrollBehavior, style.scrollPaddingTop];
    style.scrollBehavior = "smooth";
    style.scrollPaddingTop = isPhone() ? "72px" : "84px";
    return () => {
      [style.scrollBehavior, style.scrollPaddingTop] = previous;
    };
  }, []);

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-clip bg-paper max-md:pb-13.5 leading-[1.55] text-ink lining-nums"
    >
      <a
        href="#main"
        className="fixed left-3 top-3 z-200 translate-y-[-220%] bg-ink px-4 py-2.5 text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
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

const UNSPLASH = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

/* ---------------------------------- hero ---------------------------------- */

const Hero = () => {
  return (
    <section className="relative flex h-svh max-h-310 min-h-155 items-end justify-center overflow-hidden bg-dark-red pb-16 text-center text-white max-md:max-h-225 max-md:min-h-[min(560px,100svh)] max-md:pb-14">
      {/* 2D placeholder art (stands in for the hero video) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 isolate overflow-hidden bg-linear-135 from-[#59071c] via-[#861331] to-[#4b0718]"
        aria-hidden="true"
      >
        <span className="absolute right-[8%] top-[7%] aspect-square w-108 max-md:w-52.5 rounded-full border border-[rgba(255,253,248,0.15)] bg-[rgba(215,189,124,0.13)]" />
        <span className="absolute right-[16%] top-[15%] aspect-square w-32.5 max-md:w-17.5 rounded-full bg-[rgba(215,189,124,0.42)] shadow-[0_0_0_18px_rgba(215,189,124,0.045),0_0_0_40px_rgba(215,189,124,0.025)] max-md:right-[9%] max-md:top-[18%]" />
        <span className="absolute bottom-[13%] left-[-8%] block h-[35%] w-[88%] bg-[rgba(255,253,248,0.075)] [clip-path:polygon(0_60%,14%_43%,28%_55%,46%_16%,63%_49%,78%_29%,100%_55%,100%_100%,0_100%)] max-md:h-[30%] max-md:w-[115%]" />
        <span className="absolute bottom-[10%] right-[-8%] block h-[28%] w-[78%] bg-[rgba(32,3,12,0.19)] [clip-path:polygon(0_57%,18%_30%,36%_53%,55%_19%,74%_48%,100%_25%,100%_100%,0_100%)] max-md:h-[25%] max-md:w-[105%]" />
        <div className="absolute bottom-[15%] left-1/2 z-2 h-38 w-[min(62vw,780px)] -translate-x-1/2 opacity-[0.74] max-md:h-28.75 max-md:w-[94vw]">
          <span className="absolute left-[12%] top-0 h-[34%] w-[76%] bg-[rgba(255,253,248,0.16)] [clip-path:polygon(0_100%,50%_0,100%_100%)]" />
          <span className="absolute inset-x-[19%] bottom-0 h-[72%] border border-b-0 border-[rgba(255,253,248,0.19)] bg-[rgba(255,253,248,0.055)] bg-[repeating-linear-gradient(90deg,transparent_0,transparent_12.1%,rgba(255,253,248,0.18)_12.2%,rgba(255,253,248,0.18)_12.5%),repeating-linear-gradient(0deg,transparent_0,transparent_30%,rgba(255,253,248,0.13)_30.5%,rgba(255,253,248,0.13)_31.5%)]" />
        </div>
        <span className="absolute inset-x-0 bottom-0 h-[14%] border-t border-[rgba(255,253,248,0.10)] bg-[rgba(29,3,11,0.23)]" />
        <span className="absolute inset-0 bg-linear-to-b from-[rgba(35,3,12,0.04)] via-transparent via-42% to-[rgba(35,3,12,0.20)]" />
      </div>

      <div className="relative z-3 mx-auto flex w-[min(1180px,92%)] flex-col items-center text-center max-md:w-[calc(100%-36px)] max-md:max-w-160">
        <div className="text-center">
          <Text
            variant="B24_28"
            weight="regular"
            color="white"
            className="mb-3 tracking-[0.03em]!"
          >
            Rooted in values. Ready for tomorrow.
          </Text>
          <Text
            as="h1"
            variant="R56_64"
            color="white"
            className="flex w-full flex-col items-center uppercase tracking-[0.12em]! [text-shadow:0_12px_34px_rgba(0,0,0,0.35)]"
          >
            <FadeUp as="span" className="flex">
              <Text
                as="span"
                variant="B32_40"
                weight="normal"
                color="white1"
                className="tracking-[0.10em]!"
              >
                Experience
              </Text>
            </FadeUp>
            <Text></Text>

            <FadeUp delay={0.15}>
              <Text
                as="span"
                variant="B56_64"
                weight="regular"
                color="white1"
                className="relative after:absolute after:inset-x-[12%] after:bottom-[-0.14em] after:h-px after:opacity-72 after:bg-linear-to-r after:from-transparent after:via-[rgba(215,189,124,0.92)] after:to-transparent after:content-[''] max-md:tracking-[.018em] max-md:indent-0"
              >
                The Modern Gurukul
              </Text>
            </FadeUp>
          </Text>
          <p className="sr-only">
            A co-ed CBSE boarding school where traditional values meet modern
            learning, preparing children for life beyond the classroom.
          </p>
        </div>
        <FadeUp delay={0.3}>
          <a
            href="#welcome"
            aria-label="Scroll to the next section"
            className="mt-7 block opacity-95 max-md:mt-3.5"
          >
            <MoveDown size={80} />
          </a>
        </FadeUp>
      </div>
    </section>
  );
};

const TITLE = "uppercase tracking-[.045em]!";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (k) => k * k * (3 - 2 * k);
const isPhone = () => window.matchMedia("(width < 48rem)").matches;
const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    const events = ["scroll", "resize", "load"];
    events.forEach((name) =>
      window.addEventListener(name, schedule, { passive: true }),
    );
    schedule();
    return () => {
      events.forEach((name) => window.removeEventListener(name, schedule));
      cancelAnimationFrame(id);
    };
  }, []);
};

/* Image revealed through a growing, ragged-edged circle */
const Splash = ({
  ref,
  image,
  width,
  height,
  freq,
  seed,
  scale,
  radius,
  octaves = 3,
  fit = "xMidYMid meet",
  className,
  imageClass,
}) => {
  const id = useId().replace(/:/g, "");
  const circle = useRef(null);
  const art = useRef(null);
  useImperativeHandle(
    ref,
    () => ({
      reveal(p) {
        circle.current?.setAttribute("r", String(radius * p));
        if (p >= 0.999) art.current?.removeAttribute("mask");
        else art.current?.setAttribute("mask", `url(#mask${id})`);
      },
    }),
    [id, radius],
  );
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio={fit}
      aria-hidden="true"
      className={className}
    >
      <defs>
        <filter id={`edge${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={freq}
            numOctaves={octaves}
            seed={seed}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <mask
          id={`mask${id}`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={width}
          height={height}
        >
          <circle
            ref={circle}
            cx={width / 2}
            cy={height / 2}
            r="0"
            fill="#fff"
            filter={`url(#edge${id})`}
          />
        </mask>
      </defs>
      <image
        ref={art}
        href={image}
        width={width}
        height={height}
        preserveAspectRatio={fit}
        mask={`url(#mask${id})`}
        className={imageClass}
      />
    </svg>
  );
};

const Rail = ({ children }) => (
  <div className="flex snap-x snap-mandatory gap-7 overflow-x-auto px-[max(24px,calc((100vw-1240px)/2))] pb-9 pt-6 [scrollbar-color:var(--color-gold)_transparent] [scrollbar-width:thin] max-md:grid max-md:grid-cols-2 max-md:gap-3 max-md:overflow-visible max-md:px-4 max-md:pb-4">
    {children}
  </div>
);

const RailCard = ({ className = "", ...props }) => (
  <Reveal
    as="article"
    {...props}
    className={`flex shrink-0 basis-112.5 snap-start flex-col border border-[rgba(112,5,30,.2)] bg-paper p-3 pb-4.5 shadow-shadow1 odd:rotate-[-1.2deg] even:rotate-[1.2deg] hover:rotate-0 max-md:basis-auto max-md:p-2 max-md:pb-3 max-md:nth-[n+5]:hidden ${className}`}
  />
);

const MoreLink = ({ href }) => (
  <div className="hidden justify-center max-md:flex">
    <LinkButton variant="red" href={href}>
      Explore more ↗
    </LinkButton>
  </div>
);

/* ------------------------------- facts strip ------------------------------ */

const FACTS = [
  "CBSE Affiliated",
  "Classes IV to XII, co-educational",
  "22 acres, Selaqui, Dehradun",
  "24×7 medical assistance",
];

const FactsStrip = () => (
  <section
    aria-label="TIS at a glance"
    className="border-b border-b-black1/40 "
  >
    <Container>
      <div className="grid grid-cols-2 md:grid-cols-4">
        {[...FACTS, ...FACTS].map((fact, i) => (
          <Text
            key={i}
            variant="B10_14"
            weight="semibold"
            aria-hidden={i >= FACTS.length}
            className={`flex items-center justify-center gap-2.5 whitespace-nowrap py-7 uppercase tracking-[.075em]! text-primary! max-md:px-4 max-md:py-3.5 ${i >= FACTS.length ? "hidden! max-md:flex!" : ""}`}
          >
            <i
              aria-hidden="true"
              className="size-1.75 rotate-45 bg-gold max-md:size-1.25"
            />
            {fact}
          </Text>
        ))}
      </div>
    </Container>
  </section>
);

/* ------------------------------ enquiry forms ----------------------------- */

const FIELDS = [
  {
    name: "parent",
    label: "Parent's name",
    type: "text",
    placeholder: "Full name",
    autoComplete: "name",
  },
  {
    name: "mobile",
    label: "Mobile",
    type: "tel",
    placeholder: "+91",
    autoComplete: "tel",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "name@email.com",
    autoComplete: "email",
  },
  {
    name: "class",
    label: "Seeking admission to",
    prompt: "Select class",
    options: ["Class IV–V", "Class VI–VIII", "Class IX", "Class XI"],
  },
  {
    name: "state",
    label: "State / Country",
    prompt: "Select",
    options: ["Uttarakhand", "Delhi NCR", "Uttar Pradesh", "Outside India"],
  },
];
const SCHOLAR = ["Boarding", "Day scholar"];

const Field = ({ field, prefix, className }) => {
  const { name, label, prompt, options, ...input } = field;
  return options ? (
    <select
      name={name}
      aria-label={label}
      required
      defaultValue=""
      className={className}
    >
      <option value="" disabled className="text-ink">
        {prefix ? `${label}: ${prompt}` : prompt}
      </option>
      {options.map((option) => (
        <option key={option} className="text-ink">
          {option}
        </option>
      ))}
    </select>
  ) : (
    <input
      {...input}
      name={name}
      aria-label={label}
      required
      className={className}
    />
  );
};

/* No form endpoint exists yet, so never report a submission as sent */
const useEnquiry = () => {
  const [status, setStatus] = useState("");
  const onSubmit = (event) => {
    event.preventDefault();
    setStatus(
      "This enquiry form is not connected yet. Please contact admissions using WhatsApp.",
    );
  };
  return [status, onSubmit];
};

const FormFooter = ({ status, linkClass = "" }) => (
  <>
    <Text
      role="status"
      aria-live="polite"
      variant="R14_20"
      weight="semibold"
      className="text-inherit! empty:hidden"
    >
      {status}
    </Text>
    <Text variant="R14_20" className="text-inherit!">
      Or message us directly on{" "}
      <a
        href={WHATSAPP}
        className={`underline underline-offset-3 ${linkClass}`}
      >
        WhatsApp
      </a>{" "}
      at +91-9837983791
    </Text>
  </>
);

const SUBMIT = `min-h-13 min-w-63 px-8 text-[11px] font-semibold uppercase tracking-widest hover:opacity-90 max-md:w-full [clip-path:polygon(0_0,100%_0,calc(100%-14px)_50%,100%_100%,0_100%)]`;

const PHONE = "tel:+919837983791";
const MAIL = "mailto:info@tis.edu.in";
const WHATSAPP = "https://wa.me/919837983791";
const ADDRESS =
  "Dhoolkot, P.O. Selaqui, Chakrata Road, Dehradun – 248011, Uttarakhand";

const CONTACTS = [
  {
    icon: FiPhone,
    text: "Admission Helpline No.:",
    link: "+91-9837983791",
    href: PHONE,
  },
  { icon: FiMail, link: "info@tis.edu.in", href: MAIL },
  {
    icon: FaWhatsapp,
    text: "WhatsApp:",
    link: "+91-9837983791",
    href: WHATSAPP,
  },
  { icon: FiMapPin, text: ADDRESS },
];

const HeroEnquiry = () => {
  const [status, onSubmit] = useEnquiry();
  const input =
    "w-full min-w-0 rounded border border-white/34 bg-white/10! px-3.75 py-3 text-[13.5px] text-white placeholder:text-white/75 max-md:min-h-11.5 max-md:text-base";
  return (
    <section
      aria-label="Contact and enquiry"
      className="mb-9 mt-4 max-md:mb-8 max-md:mt-3"
    >
      <Container variant="base">
        <Reveal className="grid rotate-[-0.4deg] grid-cols-[360px_1fr] overflow-hidden rounded-md border-8 border-paper bg-paper shadow-[0_24px_60px_rgba(112,5,30,.2)] hover:rotate-0 max-lg:grid-cols-1 max-md:rotate-0 max-md:border-[5px]">
          <div className="px-8 pb-8 pt-9.5 max-md:px-4.5 max-md:pb-5 max-md:pt-5.5">
            <Text
              as="h3"
              variant="R32_40"
              className="uppercase mb-4 text-primary!"
            >
              Contact Us.
            </Text>
            {CONTACTS.map(({ icon: Icon, text, link, href }) => (
              <div
                key={text || link}
                className="flex gap-3 border-b border-[rgba(32,33,30,.1)] py-3.5 text-[14px] last:border-0"
              >
                <Icon
                  aria-hidden="true"
                  className="mt-0.5 size-4.5 shrink-0 text-primary"
                />
                <Text variant="R14_20" className="text-inherit!">
                  {text}{" "}
                  {link && (
                    <a href={href} className="font-semibold hover:text-primary">
                      {link}
                    </a>
                  )}
                </Text>
              </div>
            ))}
          </div>
          <form
            onSubmit={onSubmit}
            className="bg-primary px-10 pb-8 pt-9 text-white max-md:px-4.5 max-md:pb-5.5 max-md:pt-6"
          >
            <Text
              as="h3"
              variant="R32_40"
              className="uppercase mb-5 w-fit border-b-2 border-gold pb-2 text-inherit!"
            >
              Let’s Talk Admissions
            </Text>
            <div className="grid grid-cols-3 gap-3 max-lg:grid-cols-2 max-md:grid-cols-1">
              {FIELDS.map((field) => (
                <Field
                  key={field.name}
                  field={field}
                  prefix
                  className={input}
                />
              ))}
              <select
                name="type"
                aria-label="Boarding or day scholar"
                required
                className={input}
              >
                {SCHOLAR.map((option) => (
                  <option key={option} className="text-ink">
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <label className="my-4 flex items-start gap-2.5 text-xs leading-normal">
              <input
                type="checkbox"
                name="consent"
                value="yes"
                required
                className="mt-0.5 accent-gold"
              />
              I agree to receive information regarding my submitted application
              by signing up on Tulas International School, Dehradun
            </label>
            <div className="flex flex-col items-start gap-3">
              <Button
                type="submit"
                className={`bg-paper text-primary ${SUBMIT}`}
              >
                Request a call back ↗
              </Button>
              <FormFooter status={status} />
            </div>
          </form>
        </Reveal>
      </Container>
    </section>
  );
};

/* --------------------------------- welcome -------------------------------- */

const WELCOME_ART = "/home-new/welcome-campus-watercolor.webp";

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
    run.style.height =
      window.innerWidth >= 1024
        ? `${section.current.offsetHeight + vh * 0.08}px`
        : "";

    const top = run.getBoundingClientRect().top;
    const span = phone
      ? vh * 0.96 - vh * 0.02
      : vh * 0.96 - 92 + vh * 0.08 * 0.92;
    const target = clamp((vh * 0.96 - top) / span);
    const reduce = reducedMotion();
    smooth.current = reduce
      ? 1
      : smooth.current + (target - smooth.current) * 0.06;
    if (Math.abs(target - smooth.current) < 0.001)
      smooth.current = reduce ? 1 : target;
    const p = smooth.current;
    const part = (from, to) => ease(clamp((p - from) / (to - from)));

    section.current.querySelectorAll("[data-drop]").forEach((el) => {
      const [from, to] = el.dataset.drop.split(",").map(Number);
      const k = clamp((p - from) / (to - from));
      const e = ease(k);
      el.style.opacity = Math.min(1, k * 4);
      el.style.translate = `0 ${-28 * (1 - e)}px`;
      el.style.rotate = `${-0.8 * (1 - e)}deg`;
    });
    section.current
      .querySelector("[data-phrase]")
      .toggleAttribute("data-on", p > 0.19);
    section.current
      .querySelector("[data-link]")
      .toggleAttribute("data-on", p > 0.47);

    const box = art.current;
    if (window.innerWidth >= 1024) {
      const left = box.parentElement.getBoundingClientRect().left;
      box.style.width = `${Math.max(300, (window.innerWidth - left) * 1.16 + window.innerWidth * 0.035)}px`;
    } else box.style.removeProperty("width");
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
        className="overflow-x-clip pb-5 pt-9 lg:sticky lg:top-23 lg:pt-2.5 max-lg:pb-3.5 max-md:pb-6.5 max-md:pt-19"
      >
        <Container
          variant="base"
          className="relative grid grid-cols-[46%_1fr] [grid-template-areas:'title_title''copy_art'] max-md:block max-md:text-center"
        >
          <header className="relative z-2 [grid-area:title]">
            <Text
              variant="R32_40"
              data-drop="0,0.32"
              className="font-serif uppercase text-primary!"
            >
              Welcome to
            </Text>
            <Text
              as="h2"
              variant="R44_52"
              data-drop="0.03,0.38"
              className={`${TITLE} text-primary! max-xl:text-[28px]!`}
            >
              Tulas International School
            </Text>
          </header>
          <div className="relative z-2 mt-6 [grid-area:copy]">
            <Text
              variant="R16_24"
              data-drop="0.1,0.46"
              className="text-inherit!"
            >
              <span
                data-phrase
                className="border-b-2 border-transparent font-semibold transition-colors duration-500 data-on:border-gold"
              >
                The Modern Gurukul
              </span>
              , where timeless Indian values meet modern learning, and every
              child is encouraged to think independently, discover their
              strengths and grow with confidence. Since 2013, students from
              Classes IV to XII have learned and lived together on our campus in
              the foothills of Dehradun.
            </Text>
            <LinkButton
              data-link
              href="/about-tis/about-management/"
              className="mt-6 translate-y-2 border-b-2 border-primary pb-1 text-sm font-semibold opacity-0 data-on:translate-y-0 data-on:opacity-100"
              useImage="right"
            >
              Meet the School Leadership
            </LinkButton>
          </div>
          <div className="relative [grid-area:art]">
            <div
              ref={art}
              className="ml-[-6.5vw] mt-[-6vw] w-[min(72vw,1500px)] max-md:ml-[-10%] max-md:mt-0 max-md:w-[min(120%,500px)]"
            >
              <Splash
                ref={splash}
                image={WELCOME_ART}
                width={1058}
                height={599}
                freq="0.02 0.026"
                seed={7}
                scale={55}
                radius={700}
                className="block h-auto w-full"
              />
            </div>
          </div>
          <div className="pointer-events-none absolute left-[calc(50%-50vw)] top-126 w-129.5 max-md:hidden">
            <Splash
              ref={mini}
              image={WELCOME_ART}
              width={1058}
              height={599}
              freq="0.023 0.029"
              seed={11}
              scale={58}
              radius={700}
              className="block h-auto w-full opacity-60"
            />
          </div>
        </Container>
      </section>
    </div>
  );
};

/* -------------------------------- rankings -------------------------------- */

const INDIA_TODAY = {
  logo: "/home-new/india-today-logo.png",
  brand: "India Today",
};
const RANKINGS = [
  { rank: 4, place: "In India", ...INDIA_TODAY },
  {
    rank: 1,
    place: "In North India",
    logo: "/home-new/outlook-logo.png",
    brand: "Outlook",
  },
  { rank: 2, place: "In Uttarakhand", ...INDIA_TODAY },
  { rank: 1, place: "In Dehradun", ...INDIA_TODAY },
];

const Rankings = () => (
  <section aria-label="Tulas International School rankings">
    <FadeUp
      as="span"
      className="absolute left-1/2 top-0 -z-10 h-full w-[min(1100px,110vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(169,8,45,.09),transparent)]"
    />
    <Container>
      <Reveal
        as={SecHeader}
        useCenter
        removeBr
        variant="B38_40"
        title="Among India’s"
        highlight="Top Boarding Schools."
        titleClassName={TITLE}
      />
      <div className="mt-6 grid grid-cols-4 gap-y-8 max-lg:grid-cols-2">
        {RANKINGS.map((item) => (
          <Reveal
            as="article"
            key={item.place}
            aria-label={`Number ${item.rank} ${item.place.replace("In", "in")}, ${item.brand} ranking`}
            className="group flex flex-col items-center"
          >
            <div className="relative aspect-square w-48 max-md:w-36">
              <Image
                src="/home-new/tis-ranking-laurel.svg"
                alt=""
                aria-hidden="true"
                fill
                className="object-contain"
              />
              <Text
                as="span"
                variant="S12_16"
                color="primary"
                className="tracking-wides text-center uppercase top-[22%] inset-0 absolute"
              >
                Ranked
              </Text>

              <Text
                as="strong"
                variant="B63_67"
                weight="regular"
                color="primary"
                className="absolute inset-0 grid place-items-center"
              >
                #{item.rank}
              </Text>
            </div>
            <Text
              as="h3"
              variant="R20_28"
              className="mt-2 uppercase text-inherit!"
            >
              {item.place}
            </Text>
            <Image
              src={item.logo}
              alt={item.brand}
              width={156}
              height={34}
              className="mt-2 h-4.25 w-27.5 max-md:w-24 object-contain"
            />
            <i
              aria-hidden="true"
              className="mt-3 h-0.5 w-8.75 bg-gold transition-all group-hover:w-14.5 group-hover:bg-primary"
            />
          </Reveal>
        ))}
      </div>
    </Container>
  </section>
);

/* ------------------------------- difference ------------------------------- */

const IMG = (name) => `/home-new/${name}.webp`;
const FEATURES = [
  [
    "24×7",
    "Residential Support",
    "Boarding Life",
    IMG("boarding-life"),
    "Boarding Life",
    "Grow in independence, with people looking out for you.",
    "Separate boarding houses, residential mentors and structured routines help students feel supported.",
    "See a day at TIS",
    "#day",
  ],
  [
    "24×7",
    "Medical Care",
    "24/7 Medical Care",
    UNSPLASH("photo-1555854877-bab0e564b8d5"),
    "Wellbeing & Medical Care",
    "Support beyond the classroom.",
    "Mentor–mentee guidance, counselling and round-the-clock medical assistance help students navigate everyday challenges.",
    "Explore medical care",
    "/boarding-life/facilities/",
  ],
  [
    "6:1",
    "Student–Teacher Ratio",
    "6:1 Ratio",
    IMG("feature-02-classroom"),
    "Personal Attention",
    "Known as an individual. Guided to grow.",
    "A 6:1 student–teacher ratio supports closer guidance and individual attention.",
    "Discover our approach",
    "/boarding-life/our-house-system/",
  ],
  [
    "CBSE",
    "Curriculum",
    "CBSE Curriculum",
    IMG("academics-lab"),
    "Academics",
    "Learn by doing. Understand by exploring.",
    "Project-based, art-integrated and experiential learning brings the CBSE curriculum to life.",
    "Explore the curriculum",
    "/academics/affilation/",
  ],
  [
    "22 Acres",
    "Pollution-Free Campus",
    "22-Acre Campus",
    IMG("feature-01-campus"),
    "Campus",
    "Room to explore. Space to grow.",
    "A 22-acre campus in the Doon Valley gives students room to learn, play and discover.",
    "Explore the campus",
    "#tour",
  ],
  [
    "16+",
    "Sports",
    "16+ Sports",
    UNSPLASH("photo-1551958219-acbc608c6377"),
    "Sports",
    "16+ sports. More ways to find your game.",
    "From football and swimming to tennis, students can build skills, discipline and teamwork.",
    "Explore sports",
    "/beyond-academics/sports/",
  ],
  [
    "OLYMPIADS",
    "Competitive Preparation",
    "Olympiads & Exam Prep",
    IMG("feature-04-study-preparation"),
    "Academic Enrichment",
    "Go beyond the syllabus.",
    "Olympiads and competitive-exam preparation help students pursue their academic ambitions.",
    "Explore academic opportunities",
    "/academics/pedagogy/",
  ],
  [
    "INNOVATE",
    "Build & Experiment",
    "Innovation & Clubs",
    "",
    "Innovation & Clubs",
    "Turn curiosity into creation.",
    "Digital workstations, clubs and hands-on projects give students space to experiment, build and solve problems.",
    "Visit the tinkering lab",
    "/awadh-tinkering-lab/",
  ],
  [
    "25,000+",
    "Books",
    "Library & Reading",
    "",
    "Library",
    "25,000+ books. Countless worlds to explore.",
    "A welcoming space to discover ideas, build reading habits and follow curiosity.",
    "Explore publications",
    "/academics/publications/",
  ],
  [
    "MUSIC + ARTS",
    "",
    "Music & Dance",
    "",
    "Music & Dance",
    "Find your rhythm. Find your voice.",
    "Music, singing and dance invite students to explore performance and creative expression.",
    "Discover clubs & societies",
    "/beyond-academics/clubs-and-societies/",
  ],
  [
    "CREATE",
    "Make It Happen",
    "Arts & Creativity",
    "",
    "Arts & Creativity",
    "Make something only you could imagine.",
    "Art, craft and creative pursuits turn ideas into something tangible.",
    "Explore celebrations",
    "/events/celebrations/",
  ],
  [
    "BEYOND THE USUAL",
    "",
    "Specialist Sports",
    "",
    "Distinctive Sports",
    "Try something beyond the ordinary.",
    "Horse riding and a dedicated shooting range extend the sporting experience.",
    "View sports achievements",
    "/about-tis/awards-achievements/",
  ],
  [
    "5 MEALS",
    "Every Day",
    "5 Vegetarian Meals",
    IMG("feature-05-dining"),
    "Nutrition",
    "Five meals. Fuel for the whole day.",
    "Five vegetarian meals help keep students nourished through classes, activities and boarding life.",
    "Explore dining",
    "/boarding-life/food-and-nutrition/",
  ],
  [
    "RASTAA",
    "Career Counselling",
    "Career Guidance",
    IMG("feature-03-career-guidance"),
    "Future Pathways",
    "Make choices with a clearer sense of direction.",
    "Career counselling helps students explore interests, careers and higher-education options in India and abroad.",
    "Explore career guidance",
    "/academics/career-counselling/",
  ],
];

const Difference = () => {
  const section = useRef(null);
  const title = useRef(null);
  const campus = useRef(null);
  const splash = useRef(null);
  const stage = useRef(null);
  const track = useRef(null);
  const touch = useRef(null);
  const sectionTop = () =>
    section.current.getBoundingClientRect().top + window.scrollY;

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
      campus.current.style.translate = "";
    } else {
      el.style.height = "";
      track.current.style.translate = "";
      const lead = vh * 0.96 - title.current.getBoundingClientRect().top;
      const rest = Math.max(0, el.getBoundingClientRect().bottom - vh * 0.96);
      p = ease(clamp(lead / (lead + rest || 1)));
      campus.current.style.translate = `0 ${Math.min(56, vh * 0.065) * p}px`;
    }
    splash.current.reveal(reducedMotion() ? 1 : clamp(p * 1.6));
  });

  return (
    <section
      ref={section}
      id="difference"
      className="relative overflow-clip bg-paper pb-16 pt-32.5 max-md:pb-0 max-md:pt-0"
    >
      <div
        ref={campus}
        className="pointer-events-none sticky top-[8vh] z-0 mx-auto mb-[calc(-0.677*min(94vw,1320px))] w-[min(94vw,1320px)] max-md:top-[48svh] max-md:mb-[-70.46vw] max-md:ml-[-27.5vw] max-md:w-[155vw] max-md:opacity-90"
      >
        <Splash
          ref={splash}
          image="/home-new/tis-campus-parallax.png"
          width={1080}
          height={731}
          freq="0.02 0.026"
          seed={7}
          scale={55}
          radius={Math.hypot(1080, 731) * 0.62}
          className="block h-auto w-full"
          imageClass="opacity-[.38]"
        />
      </div>
      <div
        ref={stage}
        className="relative z-1 max-md:sticky max-md:top-0 max-md:h-svh max-md:overflow-hidden max-md:pb-[calc(98px+env(safe-area-inset-bottom,0px))] max-md:pt-28"
      >
        <Container>
          <Reveal
            as={SecHeader}
            ref={title}
            useCenter
            removeBr
            title="14 Things You’ll Find at"
            highlight="Tulas International School."
            para="More than a school. A place to learn, explore and grow."
            className="mb-35.5 max-md:mb-4"
            titleClassName="uppercase max-md:text-[24px]! max-md:leading-[1.1]!"
            highlightClassName="normal-case"
          />
        </Container>
        <Container
          ref={track}
          className="max-md:flex max-md:touch-pan-y max-md:items-start max-md:gap-5 max-md:px-[12vw]"
          onTouchStart={(event) => (touch.current = event.touches[0])}
          onTouchMove={(event) => {
            const from = touch.current;
            const to = event.touches[0];
            if (!isPhone() || !from) return;
            const dx = from.clientX - to.clientX;
            if (Math.abs(dx) > Math.abs(from.clientY - to.clientY))
              window.scrollBy({ top: dx, behavior: "instant" });
            touch.current = to;
          }}
          onFocus={(event) => {
            const card = event.target.closest("[data-feature]");
            if (isPhone() && card)
              window.scrollTo({
                top: sectionTop() + card.offsetLeft - window.innerWidth * 0.12,
              });
          }}
        >
          {FEATURES.map((data, index) => (
            <ThingFeature key={data[4]} data={data} index={index} />
          ))}
        </Container>
      </div>
    </section>
  );
};

/* ---------------------------------- film ---------------------------------- */

const Film = () => (
  <section
    id="film"
    className="pb-24 max-md:pb-16 pt-20 max-md:pt-14.5 text-center max-md:bg-dark-red"
  >
    <Container variant="base">
      <Reveal
        as={SecHeader}
        useCenter
        removeBr
        title="The school, in"
        highlight="fifty seconds."
        className="mb-8"
        titleClassName={`${TITLE} max-md:text-paper`}
        highlightClassName="max-md:text-gold"
      />
      <Reveal
        style={{
          backgroundImage: `linear-gradient(135deg,rgba(32,33,30,.10),rgba(32,33,30,.25)),url("${UNSPLASH("photo-1523050854058-8df90110c9f1")}"),url("${WELCOME_ART}")`,
        }}
        className="relative grid aspect-[16/8.4] place-items-center overflow-hidden bg-cover bg-center max-md:aspect-4/3 max-md:aspect-video shadow-shadow1"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"
        />
        <Button
          type="button"
          aria-label="Play the school film"
          className="relative! size-23 max-md:size-16 rounded-full bg-white pl-1 text-2xl text-primary hover:scale-105 hover:opacity-100 max-md:bg-gold"
        >
          ▶
        </Button>
        <Text
          variant="R14_20"
          color="white"
          className="absolute bottom-4 right-5 uppercase tracking-[.14em]!"
        >
          Tulas International School
        </Text>
      </Reveal>
    </Container>
  </section>
);

/* ------------------------------- a day at TIS ----------------------------- */

const DAY = [
  [
    "06:00",
    "Wake Up to a New Day",
    "Morning routines, breakfast with housemates and a fresh start.",
    "photo-1506126613408-eca07ce68773",
  ],
  [
    "07:30",
    "Learn by Asking Questions",
    "Lessons blend discussion, practical activities and ideas beyond textbooks.",
    "photo-1509062522246-3755977927d7",
  ],
  [
    "16:00",
    "Find What You Love",
    "Explore sports, clubs, music and the arts.",
    "photo-1526676037777-05a232554f77",
  ],
  [
    "18:30",
    "Study with Support",
    "Work on assignments and revision with teachers on hand.",
    "photo-1434030216411-0b793f4b4173",
  ],
  [
    "21:00",
    "Dinner, Friends and Downtime",
    "Share dinner, catch up with friends and wind down for the night.",
    "photo-1540420773420-3366772f4999",
  ],
];

const DayAtTis = () => {
  const [active, setActive] = useState(0);
  const list = useRef(null);
  const frame = useRef(null);

  useScrollFrame(() => {
    const line = isPhone()
      ? Math.max(
          window.innerHeight * 0.62,
          frame.current.getBoundingClientRect().bottom + 34,
        )
      : window.innerHeight / 2;
    const distances = [...list.current.children].map((el) => {
      const box = el.getBoundingClientRect();
      return Math.abs(box.top + box.height / 2 - line);
    });
    setActive(distances.indexOf(Math.min(...distances)));
  });

  const [time, , , photo] = DAY[active];
  return (
    <section id="day" className="pb-30 max-md:pb-18 pt-21.5 max-md:pt-15.5">
      <Container variant="base">
        <Reveal
          as={SecHeader}
          title="A Day at TIS"
          para="From first light to lights out."
          className="mb-10 max-md:sticky max-md:top-3 max-md:z-3 max-md:-mx-4 max-md:bg-paper max-md:py-2 max-md:text-center"
        />
        <div className="grid grid-cols-[1.1fr_1fr] items-start gap-[6vw] max-md:grid-cols-1 max-md:block">
          <div
            ref={frame}
            className="sticky top-26.25 h-[calc(100vh-150px)] max-h-162.5 rotate-[-1.2deg] bg-paper shadow-shadow1 max-md:top-25 max-md:z-2 max-md:mx-auto max-md:h-57.5 max-md:w-[min(100%,430px)]"
          >
            <div className="absolute inset-x-4.5 bottom-21.5 top-4.5 overflow-hidden max-md:inset-x-2 max-md:bottom-12 max-md:top-2">
              {DAY.map((item, i) => (
                <span
                  key={item[0]}
                  aria-hidden="true"
                  style={{ backgroundImage: `url("${UNSPLASH(item[3])}")` }}
                  className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
            <Text
              variant="R56_64"
              className="font-serif absolute bottom-4 left-5 text-primary! max-md:bottom-2 max-md:text-[30px]!"
            >
              {time}
            </Text>
          </div>
          <div ref={list}>
            {DAY.map(([at, title, copy], i) => (
              <article
                key={at}
                className={`flex min-h-[52vh] flex-col justify-center border-t border-[rgba(32,33,30,.14)] transition-opacity max-md:min-h-0 max-md:items-center max-md:border-0 max-md:py-12 max-md:text-center max-md:opacity-100 ${i === active ? "opacity-100" : "opacity-35"}`}
              >
                <time className="font-medium text-primary">{at}</time>
                <Text
                  as="h3"
                  variant="R32_40"
                  className="uppercase my-2 text-primary!"
                >
                  {title}
                </Text>
                <Text variant="R16_24" className="text-[#242521]!">
                  {copy}
                </Text>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

/* --------------------------------- sports --------------------------------- */

const download = (id) =>
  `https://unsplash.com/photos/${id}/download?force=true`;
const photo = (id) => UNSPLASH(id).replace("w=900", "w=1400");
const SPORTS = [
  ["Cricket", photo("photo-1531415074968-036ba1b575da")],
  ["Football", photo("photo-1551958219-acbc608c6377")],
  ["Basketball", photo("photo-1546519638-68e109498ffc")],
  ["Volleyball", photo("photo-1592656094267-764a45160876")],
  ["Swimming", photo("photo-1530549387789-4c1017266635")],
  ["Lawn Tennis", photo("photo-1595435934249-5df7ed86e1c0")],
  ["Squash", download("vvla8p0hXfc")],
  ["Badminton", photo("photo-1626224583764-f87db24ac4ea")],
  ["Table Tennis", download("JwxatcF2Oec")],
  ["Boxing", download("sJ6az6-T1u8")],
  ["Horse Riding", photo("photo-1553284965-83fd3e82fa5a")],
  ["Shooting", download("jY9mXvA15W0")],
  ["Athletics", photo("photo-1461896836934-ffe607ba8211")],
  ["Yoga", photo("photo-1544367567-0f2fcb009e0b")],
  ["Billiards", photo("photo-1756870238192-40d97ce7fcb7")],
];

const Sports = () => {
  const [active, setActive] = useState(1);
  const [seen, setSeen] = useState([1]);
  const select = (i) => {
    setActive(i);
    setSeen((list) => (list.includes(i) ? list : [...list, i]));
  };
  return (
    <section
      id="sports"
      className="grid min-h-155 grid-cols-2 bg-primary text-paper max-lg:grid-cols-1"
    >
      <div className="relative overflow-hidden max-lg:min-h-67.5">
        {seen.map((i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{ backgroundImage: `url("${SPORTS[i][1]}")` }}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <span className="absolute right-4 top-4 bg-paper px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary">
          {SPORTS[active][0]}
        </span>
      </div>
      <div className="p-18.5 max-md:px-5 max-md:py-10.5">
        <Reveal
          as={SecHeader}
          changeColor
          title="ONE CAMPUS."
          highlight="16+ SPORTS."
          paraVariant="R16_24"
          para="From first tries to serious competition, students can find their game across fields, courts, the pool and the shooting range."
          className="gap-4!"
        />
        <div className="my-6 grid grid-cols-2 gap-x-6">
          {SPORTS.map(([name], i) => (
            <Button
              key={name}
              type="button"
              aria-pressed={i === active}
              onClick={() => select(i)}
              onMouseEnter={() => select(i)}
              onFocus={() => select(i)}
              className={`justify-start! gap-3! border-b py-2 text-left text-sm hover:opacity-100 ${i === active ? "border-gold text-gold" : "border-white/28"}`}
            >
              <b className="w-6 text-[11px] font-medium">
                {String(i + 1).padStart(2, "0")}
              </b>
              {name}
            </Button>
          ))}
          <Text variant="R14_20" className="py-2 text-inherit!">
            <b className="mr-3">+</b>& more
          </Text>
        </div>
        <LinkButton
          variant="red"
          href="/beyond-academics/sports/"
          aria-label="Explore sports at Tulas International School"
          className="bg-paper! hover:bg-white! text-primary!"
        >
          Explore sports ↗
        </LinkButton>
      </div>
    </section>
  );
};

/* ---------------------------- events and awards --------------------------- */

const EVENTS = [
  [
    "Annual Sports Day",
    "Relive the Action",
    "https://garhwalpost.in/tulas-international-school-hosts-11th-annual-sports-day/",
    "photo-1526676037777-05a232554f77",
  ],
  [
    "Confluence: Annual Cultural Fest",
    "Explore the Fest",
    "/events/confluence/",
    "photo-1501386761578-eac5c94b800a",
  ],
  [
    "Founder’s Day",
    "Discover the Tradition",
    "/events/founders-day/",
    "photo-1529390079861-591de354faf5",
  ],
  [
    "38th National Games Torch Relay",
    "See the Highlights",
    "/events/national-games/",
    "photo-1551958219-acbc608c6377",
  ],
  [
    "Inter-House Folk Dance Competition",
    "Watch the Performances",
    "/events/celebrations/",
    "photo-1504609813442-a8924e83f76e",
  ],
  [
    "Ashirwad Ceremony",
    "Discover the Ceremony",
    "/events/celebrations/",
    "photo-1511632765486-a01980e01a18",
  ],
];

const Events = () => (
  <section
    id="campus"
    aria-label="Events at TIS"
    className="py-24 max-md:py-16 text-center"
  >
    <Container variant="base">
      <Reveal
        as={SecHeader}
        useCenter
        title="Events at TIS"
        para="A year of performances, traditions, competition and community."
        titleClassName={TITLE}
        paraClassName="text-primary!"
      />
    </Container>

    <Rail>
      {EVENTS.map(([title, cta, href, image], i) => (
        <RailCard key={title}>
          <span
            aria-hidden="true"
            style={{ backgroundImage: `url("${UNSPLASH(image)}")` }}
            className="block aspect-16/10 bg-cover bg-center max-md:aspect-4/3"
          />
          <Text
            variant="B24_28"
            weight="regular"
            className="font-serif my-4 flex-1 text-primary! max-md:my-2 max-md:text-sm!"
          >
            <b className="mr-2 font-normal max-md:hidden">
              {String(i + 1).padStart(2, "0")}
            </b>{" "}
            {title}
          </Text>
          <LinkButton
            variant="red"
            href={href}
            className="self-center max-md:hidden!"
          >
            {cta} ↗
          </LinkButton>
        </RailCard>
      ))}
    </Rail>
    <MoreLink href="/events/" />
  </section>
);

const AWARDS = [
  [
    "Education Today",
    "Top 10 Best Boarding School of India",
    "Awarded by Education Today in its nationwide ranking.",
    "View Recognition",
  ],
  [
    "Golden Star Awards",
    "Best Boarding School in Uttarakhand",
    "Presented by Kirron Kher, Member of Parliament.",
    "View Recognition",
  ],
  [
    "Discover Uttarakhand",
    "Uttarakhand Icon Awards",
    "Presented to Tulas International for educational excellence.",
    "Discover the Award",
  ],
];
const AWARDS_URL = "/about-tis/awards-achievements/";

const SlotCard = ({ id, tag, title, copy, children }) => (
  <RailCard className="px-3.5!">
    <ImageSlot
      id={id}
      tag={tag}
      className="aspect-16/10 max-md:aspect-4/3 max-md:[&>span]:max-w-full"
    />
    <Text
      as="h3"
      variant="B24_28"
      weight="regular"
      className="mt-4 text-primary! max-md:mt-2 max-md:text-sm!"
    >
      {title}
    </Text>
    <Text
      variant="R14_20"
      className="mt-2 flex-1 max-md:text-[11px]! text-inherit!"
    >
      {copy}
    </Text>
    {children}
  </RailCard>
);

const Awards = () => (
  <section id="awards" className="py-22 max-md:py-14.5 text-center">
    <Container variant="base">
      <Reveal
        as={SecHeader}
        useCenter
        removeBr
        title="Recognised for"
        highlight="Excellence."
        para="Recognition for the education, care and opportunities we provide."
        paraClassName="text-primary!"
      />
    </Container>
    <Rail>
      <RailCard className="items-center justify-center bg-primary! pb-10! text-paper [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-22px),0_100%)]">
        <span className="border border-gold px-3 py-1 text-[11px] uppercase tracking-[.12em] text-gold">
          Careers360 · 2024
        </span>
        <Text
          as="strong"
          variant="B79_83"
          weight="regular"
          className="font-serif my-3 text-inherit! max-md:text-[34px]! max-md:leading-tight!"
        >
          AAAA+
        </Text>
        <i aria-hidden="true" className="h-px w-16 bg-gold" />
        <Text
          as="h3"
          variant="B24_28"
          weight="regular"
          className="mt-4 max-md:text-sm! text-inherit!"
        >
          Residential School Rating
        </Text>
        <Text
          variant="R14_20"
          className="mt-2 max-md:text-[11px]! text-inherit!"
        >
          Careers360 rating for residential schools, 2024.
        </Text>
      </RailCard>
      {AWARDS.map(([tag, title, copy, cta], i) => (
        <SlotCard
          key={tag}
          id={`award-${i + 1}`}
          tag={tag}
          title={title}
          copy={copy}
        >
          <LinkButton
            variant="red"
            href={AWARDS_URL}
            className="mt-4 self-center max-md:hidden!"
          >
            {cta} ↗
          </LinkButton>
        </SlotCard>
      ))}
    </Rail>
    <MoreLink href={AWARDS_URL} />
  </section>
);

/* ----------------------------- voices and guests -------------------------- */

const VOICES = [
  [
    "Tulas has helped Krishna grow through academics, sports and extracurricular activities.",
    "Namita Agarwal",
    "Mother of Krishna Agarwal",
    IMG("feature-03-career-guidance"),
  ],
  [
    "I’m grateful to the management and teachers for taking such good care of my son.",
    "Tashi Tsering",
    "Father of Jigmet Skaldon",
    IMG("boarding-life"),
  ],
  [
    "The staff are supportive and cooperative. Our son always speaks highly of the school.",
    "Sandeep Kumar",
    "Father of Aryan",
    IMG("feature-02-classroom"),
  ],
  [
    "TIS gives children excellent exposure and a well-planned academic experience.",
    "Suresh Kumar",
    "Father of Aditya Kumar",
    IMG("academics-lab"),
  ],
  [
    "It has been a wonderful journey for my daughter. The boarding facilities are excellent.",
    "Ashu Arora",
    "Mother of Manisha Changrani",
    IMG("feature-04-study-preparation"),
  ],
  [
    "We’re happy with the education, sports and recreational facilities at TIS.",
    "Gulabdas Gupta",
    "Father of Annika Gulabdas Gupta",
    IMG("feature-01-campus"),
  ],
];

const Voices = () => (
  <section id="voices" className="bg-paper py-25 max-md:py-16">
    <Container variant="base">
      <Reveal
        as={SecHeader}
        useCenter
        title="What Families Say About TIS."
        para="Hear from parents about the learning, care and community their children experience at TIS."
        className="mb-10"
      />
      <div className="grid grid-cols-3 gap-8 max-lg:grid-cols-2 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-3 max-md:overflow-x-auto max-md:pb-4">
        {VOICES.map(([quote, name, relation, fallback], i) => (
          <Reveal
            as="figure"
            key={name}
            className="flex flex-col border border-[rgba(169,8,45,.16)] bg-paper p-3 shadow-shadow1 odd:rotate-[-0.9deg] even:rotate-[.9deg] max-md:basis-[calc(50%-6px)] max-md:shrink-0 max-md:snap-start"
          >
            <ImageSlot
              id={`voice-${i + 1}`}
              fallback={fallback}
              className="aspect-16/10 max-md:aspect-4/3"
            />
            <span
              aria-hidden="true"
              className="mt-2 text-[44px] leading-none text-primary"
            >
              “
            </span>
            <Text
              as="blockquote"
              variant="R16_24"
              className="flex-1 font-serif italic max-md:text-[13px]! text-inherit!"
            >
              {quote}
            </Text>
            <figcaption className="mt-4 text-sm font-semibold uppercase text-primary max-md:text-[11px]">
              {name}{" "}
              <span className="block font-serif font-normal normal-case italic text-muted">
                {relation}
              </span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </Container>
  </section>
);

const GUESTS = [
  [
    "Basketball",
    "Vishesh Bhriguvanshi",
    "Indian basketball captain and 2008 Asian Beach Games gold medallist.",
  ],
  [
    "Shooting",
    "Prakashi & Chandro Tomar",
    "The Shooter Dadis, celebrated national shooting medallists.",
  ],
  [
    "Archery",
    "Abhishek Verma",
    "Arjuna Awardee and Asian Games gold medallist in archery.",
  ],
  [
    "Archery",
    "Aditi Gopichand Swami",
    "Arjuna Awardee and world champion in compound archery.",
  ],
];

const Guests = () => (
  <section id="guests" className="py-25 max-md:py-16 text-center">
    <Container variant="base">
      <Reveal
        as={SecHeader2}
        useCenter
        removeBr
        labelFirst="Influential personalities"
        labelRest="on campus"
        title="Great People."
        highlight="Lasting Inspiration."
        para="From sporting champions to cultural icons, the guests who visit TIS bring students face-to-face with remarkable journeys."
        titleClassName={TITLE}
        paraClassName="max-w-3xl! text-muted!"
      />
    </Container>
    <Rail>
      {GUESTS.map(([tag, name, copy], i) => (
        <SlotCard
          key={name}
          id={`guest-${i + 1}`}
          tag={tag}
          title={name}
          copy={copy}
        />
      ))}
    </Rail>
  </section>
);

/* ----------------------------- global pathways ---------------------------- */

const PARTNERS = [
  [
    "trinity-college-london.png",
    "Trinity College London",
    "Speech, drama & music",
  ],
  ["inseec-u.png", "INSEEC Business School", "France · Higher education"],
  [
    "highlands-islands.png",
    "University of the Highlands and Islands",
    "Scotland, UK",
  ],
  ["aaoa.jpg", "Asian Academy of Aeronautics", "Aviation & aerospace"],
  [
    "autonoma-chile.png",
    "Universidad Autónoma de Chile",
    "Research & exchange",
  ],
  ["andorra.jpg", "Universitat d’Andorra", "European partner link"],
];
const DESTINATIONS = [
  "University of Texas · USA",
  "University of Swansea · UK",
  "Nova Scotia College · Canada",
  "Canberra Business College · Australia",
  "Middlesex University · Dubai",
  "Karaganda Medical University",
];
const PATHWAY_CARD =
  "border border-[rgba(169,8,45,.18)] border-t-[3px] border-t-primary bg-paper p-12 max-md:p-6.5";

const GlobalPathways = () => (
  <section id="global" className="bg-cream py-25 max-md:py-12">
    <Container variant="base">
      <Reveal
        as={SecHeader}
        useCenter
        title="A World of Opportunity."
        para="Global university links, cultural experiences and language learning help students explore opportunities beyond borders."
        titleClassName={TITLE}
        paraClassName="max-w-3xl! text-primary!"
      />
      <div className="my-8 flex justify-center gap-12 text-center">
        {[
          ["12+", "Global collaborations"],
          ["3+", "Foreign languages"],
        ].map(([value, label]) => (
          <div key={label}>
            <Text
              as="strong"
              variant="R56_64"
              className="font-serif block text-primary!"
            >
              {value}
            </Text>
            <Text variant="R14_20" className="text-inherit!">
              {label}
            </Text>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[1.15fr_minmax(300px,.85fr)] gap-6 max-md:grid-cols-1">
        <Reveal as="article" className={PATHWAY_CARD}>
          <Text as="h3" variant="R32_40" className="uppercase text-primary!">
            Global University Partnerships
          </Text>
          <Text variant="R16_24" className="mt-2 text-inherit!">
            Academic links that broaden learning and open doors to new
            opportunities.
          </Text>
          <ul className="mt-6 grid grid-cols-2 gap-4 max-lg:grid-cols-1">
            {PARTNERS.map(([file, name, note]) => (
              <li key={name} className="flex items-center gap-3">
                <span className="grid h-12 w-26 shrink-0 place-items-center bg-white px-1">
                  <Image
                    src={`/home-new/university-${file}`}
                    alt={`${name} logo`}
                    width={104}
                    height={48}
                    className={`w-full object-contain ${file === "aaoa.jpg" ? "h-13" : "h-12"}`}
                  />
                </span>
                <span className="text-sm font-semibold leading-snug">
                  {name}
                  <small className="block font-normal text-muted">{note}</small>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal
          as="article"
          className={`${PATHWAY_CARD} flex flex-col items-start`}
        >
          <Text as="h3" variant="R32_40" className="uppercase text-primary!">
            Think Beyond Borders
          </Text>
          <Text variant="R16_24" className="mt-2 text-inherit!">
            Explore higher education pathways across Europe, North America,
            Australia and the Middle East.
          </Text>
          <ul className="my-5 flex flex-wrap gap-2">
            {DESTINATIONS.map((place) => (
              <li
                key={place}
                className="border border-[rgba(169,8,45,.18)] px-3 py-1.5 text-xs"
              >
                {place}
              </li>
            ))}
          </ul>
          <LinkButton
            href="#enquire"
            className="text-xs font-semibold uppercase tracking-widest text-primary underline underline-offset-4"
          >
            Explore study pathways ↗
          </LinkButton>
          <Text
            variant="R14_20"
            className="mt-6 border-l-4 border-gold bg-cream p-4 text-inherit!"
          >
            Preparation for DELE (Spanish), JLPT (Japanese) and TOEFL.
          </Text>
        </Reveal>
      </div>
    </Container>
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
    <section
      ref={section}
      id="tour"
      className="relative isolate grid min-h-170 max-md:min-h-125 place-items-center overflow-hidden py-32.5 max-md:py-21 text-center"
    >
      <div ref={art} className="absolute -inset-y-10 inset-x-0 -z-20">
        <Splash
          ref={splash}
          image={WELCOME_ART}
          width={1058}
          height={599}
          freq="0.025 0.035"
          octaves={2}
          seed={17}
          scale={34}
          radius={Math.hypot(1058, 599) * 0.72}
          fit="xMidYMid slice"
          className="size-full opacity-[.78]"
        />
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-[rgba(255,253,248,.8)] via-[rgba(255,253,248,.7)] to-[rgba(255,253,248,.84)]"
      />
      <Reveal
        as={Container}
        variant="base"
        className="flex flex-col items-center"
      >
        <SecHeader
          useCenter
          title="Explore TIS, from anywhere."
          para="Take a closer look at our classrooms, labs, boarding houses and sports facilities."
          className="mb-7 gap-4!"
          titleClassName={TITLE}
          paraClassName="max-w-2xl! text-primary!"
        />
        <LinkButton variant="red" href="#enquire" className="rotate-[-0.35deg]">
          Ask About a Virtual Tour ↗
        </LinkButton>
      </Reveal>
    </section>
  );
};

const WaStrip = () => (
  <section
    aria-label="Prospectus on WhatsApp"
    className="bg-primary py-11 text-white"
  >
    <Container
      variant="base"
      className="flex items-center justify-between gap-6 max-md:flex-col max-md:text-center"
    >
      <Reveal
        as={SecHeader}
        changeColor
        variant="B38_40"
        paraVariant="R16_24"
        title="Planning for 2026–27?"
        para="Get the prospectus, class availability and fee details on WhatsApp."
        className="gap-1!"
        titleClassName="uppercase"
      />
      <LinkButton
        variant="red"
        href={WHATSAPP}
        className="shrink-0 bg-paper! hover:bg-white! text-ink!"
      >
        Get prospectus on WhatsApp ↗
      </LinkButton>
    </Container>
  </section>
);

/* ----------------------------------- faq ---------------------------------- */

const FAQS = [
  [
    "How is student wellbeing supported?",
    "Every student has a dedicated mentor, access to professional counselling and 24/7 on-campus medical assistance.",
  ],
  [
    "How does TIS balance academics and activities?",
    "A structured school day brings together CBSE lessons, practical learning, clubs and sports. Ask admissions for the current timetable.",
  ],
  [
    "What does boarding include?",
    "Boarding includes separate residential houses for boys and girls, five vegetarian meals, laundry, housekeeping and evening prep. Ask admissions to confirm current inclusions.",
  ],
  [
    "Which classes can apply?",
    "Admissions are open for Classes IV–XII, subject to current class availability.",
  ],
  [
    "How can we understand the full cost?",
    "Request the current fee schedule from admissions to review tuition, boarding, dining and other applicable charges.",
  ],
];

const Faq = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-cream py-25 max-md:py-16">
      <Container
        variant="base"
        className="grid grid-cols-[1fr_1.35fr] items-start gap-[7vw] max-lg:grid-cols-1"
      >
        <Reveal className="flex flex-col items-start">
          <SecHeader
            title="Choosing a Boarding School? Start Here."
            para="Get clear answers about student wellbeing, academics, boarding and fees."
            className="mb-5 gap-5!"
            paraClassName="text-inherit!"
          />
          <LinkButton variant="red" href="#enquire">
            Talk to admissions ↗
          </LinkButton>
        </Reveal>
        <div>
          {FAQS.map(([question, answer], i) => (
            <div
              key={question}
              className="border-b border-[rgba(169,8,45,.22)]"
            >
              <Button
                type="button"
                aria-expanded={open === i}
                aria-controls={`faq${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex! w-full justify-between! gap-4! py-6 text-left text-primary hover:opacity-100 max-md:py-4.5"
              >
                <Text
                  as="span"
                  variant="R20_28"
                  className="font-serif text-inherit!"
                >
                  {question}
                </Text>
                <span aria-hidden="true" className="text-2xl">
                  {open === i ? "−" : "+"}
                </span>
              </Button>
              <Text
                id={`faq${i}`}
                variant="R16_24"
                hidden={open !== i}
                className="pb-6 text-inherit!"
              >
                {answer}
              </Text>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

/* --------------------------------- enquire -------------------------------- */

const ENQUIRE_CONTACTS = [
  { label: "Admissions helpline", text: "+91-9837983791", href: PHONE },
  { label: "Email", text: "info@tis.edu.in", href: MAIL },
  { label: "Visit", text: ADDRESS },
];

const Enquire = () => {
  const [status, onSubmit] = useEnquiry();
  const [scholar, setScholar] = useState(SCHOLAR[0]);
  const label =
    "flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-[.06em] text-primary";
  const input =
    "w-full min-w-0 border border-[rgba(32,33,30,.2)] bg-white px-3 py-3 text-sm font-normal normal-case tracking-normal text-ink max-md:text-base";
  return (
    <section
      id="enquire"
      className="bg-primary py-30 max-md:py-18 text-white max-md:pb-14 max-md:pt-14.5"
    >
      <Container
        variant="base"
        className="grid grid-cols-2 items-start gap-[6vw] max-md:grid-cols-1 max-md:gap-10"
      >
        <Reveal>
          <SecHeader
            changeColor
            title="Come See TIS for Yourself."
            para="Tell us about your child. Our admissions team will guide you through class availability, boarding and fees."
            className="mb-6 gap-6!"
            titleClassName={TITLE}
          />
          <div className="space-y-5">
            {ENQUIRE_CONTACTS.map(({ label, text, href }) => (
              <div key={label}>
                <Text as="small" variant="S12_16" className="text-gold! block">
                  {label}
                </Text>
                {href ? (
                  <a
                    href={href}
                    className="font-serif text-[28px] hover:text-gold"
                  >
                    {text}
                  </a>
                ) : (
                  <Text variant="R16_24" className="text-inherit!">
                    {text}
                  </Text>
                )}
              </div>
            ))}
          </div>
        </Reveal>
        <form
          onSubmit={onSubmit}
          className="flex rotate-[1.4deg] flex-col gap-4 bg-paper p-9.5 text-ink shadow-[0_28px_60px_rgba(0,0,0,.28)] transition-[rotate] hover:rotate-0 max-md:rotate-0 max-md:px-4.5 max-md:py-6"
        >
          {FIELDS.map((field) => (
            <label key={field.name} className={label}>
              {field.label}
              <Field field={field} className={input} />
            </label>
          ))}
          <fieldset>
            <legend className={`${label} mb-1.5`}>
              Boarding / Day scholar
            </legend>
            <input type="hidden" name="type" value={scholar} />
            <div className="grid grid-cols-2 gap-2">
              {SCHOLAR.map((option) => (
                <Button
                  key={option}
                  type="button"
                  aria-pressed={scholar === option}
                  onClick={() => setScholar(option)}
                  className={`border border-ink py-2.5 text-sm ${scholar === option ? "bg-ink text-white" : ""}`}
                >
                  {option}
                </Button>
              ))}
            </div>
          </fieldset>
          <Button
            type="submit"
            className={`self-start bg-primary text-white ${SUBMIT}`}
          >
            Request a call back ↗
          </Button>
          <FormFooter status={status} linkClass="text-primary" />
        </form>
      </Container>
    </section>
  );
};

/* --------------------------------- footer --------------------------------- */

const EXPLORE = [
  ["About", "#welcome"],
  ["The Difference", "#difference"],
  ["Boarding", "#day"],
  ["Sports", "#sports"],
  ["Global Alliances", "#global"],
  ["Admission procedure", "#enquire"],
  ["Fee structure", "#enquire"],
  ["FAQs", "#faq"],
  ["Mandatory disclosure", "/cbse-documents/"],
];
const FOOT_CARD = "bg-cream px-9 py-10.5 text-primary max-md:px-6 max-md:py-8";

const Footer = () => (
  <footer
    id="footer"
    className="bg-[#1d1c1a] pb-6 pt-21.25 text-cream max-md:pt-14.5"
  >
    <Container variant="base">
      <div className="mb-13.75 grid grid-cols-[1fr_1.1fr_1.1fr] items-center gap-9.5 max-lg:grid-cols-1">
        <div className="flex flex-col items-center gap-4 text-center">
          <Image
            src="/home-new/tis-logo.png"
            alt="Tulas International School logo"
            width={1500}
            height={1784}
            className="h-auto max-h-47.5 w-68.5 max-md:w-47.5 object-contain"
          />
          <Text variant="R14_20" className="text-inherit!">
            The Modern Gurukul · CBSE affiliation no. 3530370 · Co-educational ·
            Dehradun
          </Text>
        </div>
        <div className={`${FOOT_CARD} rotate-[-2.2deg]`}>
          <Text
            as="h4"
            variant="R32_40"
            className="uppercase mb-4 text-inherit!"
          >
            Contact
          </Text>
          <Text variant="R16_24" className="text-inherit!">
            <strong>Admissions helpline:</strong>{" "}
            <a href={PHONE}>+91-9837983791</a>
            <br />
            <strong>Email:</strong> <a href={MAIL}>info@tis.edu.in</a>
          </Text>
          <Text variant="R16_24" className="mt-4 text-inherit!">
            {ADDRESS}
          </Text>
        </div>
        <nav aria-label="Footer" className={`${FOOT_CARD} rotate-[1.8deg]`}>
          <Text
            as="h4"
            variant="R32_40"
            className="uppercase mb-4 text-inherit!"
          >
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
      <div className="flex flex-wrap justify-between gap-3 border-t border-white/20 pt-5.5 text-[12.5px] opacity-85">
        <span>© Tulas International School</span>
        <span>Concept design. Photos to be updated.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </Container>
  </footer>
);

const FloatingCta = () => (
  <div className="fixed bottom-4.5 right-4.5 z-80 flex max-md:inset-x-0 max-md:bottom-0">
    {[
      [
        "Enquire / apply ↗",
        "#enquire",
        "bg-primary text-white [clip-path:polygon(12%_0,100%_0,100%_100%,12%_100%,0_50%)]",
      ],
      [
        "WhatsApp ↗",
        WHATSAPP,
        "bg-teal text-ink [clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]",
      ],
    ].map(([text, href, tone]) => (
      <LinkButton
        key={href}
        href={href}
        className={`min-h-11 min-w-37.5 px-6 text-xs font-semibold uppercase tracking-[.06em] max-md:h-13.5 max-md:flex-1 max-md:[clip-path:none] ${tone}`}
      >
        {text}
      </LinkButton>
    ))}
  </div>
);
