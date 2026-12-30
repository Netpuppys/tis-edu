"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { MoveDown } from "lucide-react";
import {
  FiMail,
  FiMapPin,
  FiPause,
  FiPhone,
  FiPlay,
  FiVolume2,
  FiVolumeX,
} from "react-icons/fi";

import { Button, LinkButton } from "@/components/common/Button";
import Reveal from "@/components/common/animation/Reveal";
import { Container } from "@/components/common/container";
import FadeUp from "@/components/common/FadeUp";
import Image from "@/components/common/Image";
import { Text } from "@/components/common/Text";
import {
  ClassOptions,
  CountryCodeOptions,
  FormLoadingOverlay,
  StateOptions,
} from "@/components/forms/FormFields";
import Header from "@/components/layout/header";
import { useUtmParams } from "@/context/UtmContext";
import { useOtpVerification } from "@/hooks/useOtpVerification";
import {
  LEAD_BASE,
  SUBMIT_ERROR,
  saveLead,
  utmLeadFields,
} from "@/lib/api/leads";

import {
  Carousel,
  DayCard,
  PhotoCard,
  SecHeader,
  ThingFeature,
} from "./component";

const PHONE = "tel:+919837983791";
const MAIL = "mailto:info@tis.edu.in";
const WHATSAPP = "https://wa.me/919837983791";
const ADDRESS =
  "Dhoolkot, P.O. Selaqui, Chakrata Road, Dehradun – 248011, Uttarakhand";

const VIMEO = "https://player.vimeo.com";
const VIMEO_PARAMS =
  "autopause=0&player_id=0&app_id=58479&playsinline=1&title=0&byline=0&portrait=0";
const VIDEO = `${VIMEO}/video/1258742310?${VIMEO_PARAMS}`; // 16:9
const VIDEO_MOBILE = `${VIMEO}/video/1258741686?${VIMEO_PARAMS}`; // 9:16
const HERO_PARAMS = "&muted=1&loop=1&controls=0";
const VIMEO_ALLOW =
  "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share";

export default function HomeNew() {
  /* Smooth anchor scrolling that clears the sticky header */
  useEffect(() => {
    const { style } = document.documentElement;
    const previous = [style.scrollBehavior, style.scrollPaddingTop];
    style.scrollBehavior = "smooth";
    style.scrollPaddingTop = window.matchMedia("(width < 64rem)").matches
      ? "0px"
      : "90px";
    return () => {
      [style.scrollBehavior, style.scrollPaddingTop] = previous;
    };
  }, []);

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-clip bg-paper leading-[1.55] text-ink"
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
        <DayAtTis />
        <Film />
        <Sports />
        <Voices />
        <Awards />
        <Events />
        <Guests />
        <GlobalPathways />
        <Tour />
        <Faq />
        <Enquire />
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
}

/* ---------------------------------- hero ---------------------------------- */

const VIDEO_BUTTON =
  "size-10.5 rounded-full border border-white/75 bg-black/20 text-white max-md:size-11";

const MOBILE_QUERY = "(width < 48rem)";
const watchMobile = (onChange) => {
  const query = window.matchMedia(MOBILE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const Hero = () => {
  const section = useRef(null);
  const vimeo = useRef(null);
  /* null until hydrated, so a phone never loads the desktop embed first */
  const mobile = useSyncExternalStore(
    watchMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => null,
  );
  const wanted = useRef(true); // false once the visitor pauses the video
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const mutedNow = useRef(true); // lets a newly loaded embed match the button

  const sendVimeo = (method, value) =>
    vimeo.current?.contentWindow?.postMessage(
      JSON.stringify({ method, value }),
      VIMEO,
    );

  /* Play only while the hero is on screen, and never start by itself with reduced motion */
  useEffect(() => {
    let visible = false;
    let ready = false; // the embed takes commands only after its "ready" event
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wanted.current = false;
    }

    const sync = () => {
      if (!ready) return;
      sendVimeo(visible && wanted.current ? "play" : "pause");
    };

    const onMessage = ({ origin, source, data }) => {
      if (origin !== VIMEO || source !== vimeo.current?.contentWindow) return;
      let event;
      try {
        ({ event } = typeof data === "string" ? JSON.parse(data) : data);
      } catch {
        return;
      }
      if (event === "ready") {
        ready = true;
        sendVimeo("addEventListener", "play");
        sendVimeo("addEventListener", "pause");
        sendVimeo("setMuted", mutedNow.current);
        sync();
      } else if (event === "play") setPaused(false);
      else if (event === "pause") setPaused(true);
    };
    window.addEventListener("message", onMessage);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.15 },
    );
    observer.observe(section.current);
    return () => {
      observer.disconnect();
      window.removeEventListener("message", onMessage);
    };
  }, [mobile]);

  const togglePlay = () => {
    wanted.current = paused;
    sendVimeo(paused ? "play" : "pause");
  };

  const toggleMuted = () => {
    mutedNow.current = !muted;
    sendVimeo("setMuted", !muted);
    setMuted(!muted);
  };

  return (
    <section
      ref={section}
      className="relative flex h-svh max-h-310 min-h-155 items-end justify-center overflow-hidden bg-charcoal pb-16 text-center text-white max-md:min-h-140 max-md:pb-16"
    >
      <Image
        src="/home-new/hero-poster.webp"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        className="object-cover"
      />
      {/* Sized to cover the hero; the poster shows until it loads */}
      {mobile !== null && (
        <div className="[container-type:size] pointer-events-none absolute inset-0 overflow-hidden">
          <iframe
            key={mobile ? "mobile" : "desktop"}
            ref={vimeo}
            src={(mobile ? VIDEO_MOBILE : VIDEO) + HERO_PARAMS}
            title="Tula's International School video"
            aria-hidden="true"
            tabIndex={-1}
            allow={VIMEO_ALLOW}
            referrerPolicy="strict-origin-when-cross-origin"
            className={`absolute left-1/2 top-1/2 max-w-none -translate-1/2 border-0 ${
              mobile
                ? "h-[max(100cqh,177.78cqw)] w-[max(100cqw,56.25cqh)]"
                : "h-[max(100cqh,56.25cqw)] w-[max(100cqw,177.78cqh)]"
            }`}
          />
        </div>
      )}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-black/15 bg-linear-to-b from-black/40 via-transparent via-40% to-black/55"
      />

      <div className="absolute right-[3.2%] top-1/2 z-3 flex -translate-y-1/2 flex-col gap-2.5 max-md:bottom-58 max-md:right-4 max-md:top-auto max-md:translate-y-0 max-md:flex-row">
        <Button
          type="button"
          aria-label={paused ? "Play video" : "Pause video"}
          onClick={togglePlay}
          className={VIDEO_BUTTON}
        >
          {paused ? <FiPlay /> : <FiPause />}
        </Button>
        <Button
          type="button"
          aria-label={muted ? "Unmute video" : "Mute video"}
          onClick={toggleMuted}
          className={VIDEO_BUTTON}
        >
          {muted ? <FiVolumeX /> : <FiVolume2 />}
        </Button>
      </div>

      <div className="relative z-2 flex flex-col items-center px-4">
        <Text
          variant="B24_28"
          weight="regular"
          color="white"
          className="mb-4 font-serif tracking-[0.03em]! max-md:mb-3 max-md:text-base! max-md:leading-snug!"
        >
          Rooted in values. Ready for tomorrow.
        </Text>
        <Text
          as="h1"
          variant="R56_64"
          color="white"
          className="flex flex-col items-center uppercase"
        >
          <FadeUp as="span" className="flex">
            <Text
              as="span"
              variant="B32_40"
              weight="normal"
              color="white1"
              className="tracking-[0.18em]! max-md:text-lg! max-md:leading-6!"
            >
              Experience
            </Text>
          </FadeUp>
          <FadeUp as="span" delay={0.15} className="flex">
            <Text
              as="span"
              variant="B56_64"
              weight="regular"
              color="white1"
              className="relative tracking-[0.11em]! after:absolute after:inset-x-[12%] after:-bottom-1 after:h-px after:bg-linear-to-r after:from-transparent after:via-gold after:to-transparent max-md:text-[30px]! max-md:leading-9! max-md:tracking-[.02em]!"
            >
              The Modern Gurukul
            </Text>
          </FadeUp>
        </Text>
        <p className="sr-only">
          A CBSE-affiliated, co-educational boarding school in Dehradun, where
          classroom learning and residential life go hand in hand.
        </p>
        <FadeUp delay={0.3}>
          <a
            href="#welcome"
            aria-label="Scroll to the next section"
            className="mt-6 block max-md:mt-3"
          >
            <MoveDown
              strokeWidth={1}
              className="h-17 w-auto max-md:h-13"
              aria-hidden="true"
            />
          </a>
        </FadeUp>
      </div>
    </section>
  );
};

/* ------------------------------- facts strip ------------------------------ */

const FACTS = [
  ["CBSE", "Affiliated"],
  ["Classes IV–XII", "Co-educational"],
  ["22 Acres", "Selaqui, Dehradun"],
  ["24×7", "Medical Assistance"],
];

const FactsStrip = () => (
  <section aria-label="TIS at a glance">
    <Container>
      <ul className="grid grid-cols-4 max-md:grid-cols-2">
        {FACTS.map(([value, label]) => (
          <li
            key={label}
            className="flex flex-col items-center border-black1/10 py-4 text-center md:not-last:border-r max-md:odd:border-r max-md:nth-[-n+2]:border-b"
          >
            <i
              aria-hidden="true"
              className="mb-2 size-1.75 rotate-45 bg-gold max-md:size-1.5"
            />
            <Text
              variant="R32_40"
              color="primary"
              className="font-serif max-md:leading-7!"
            >
              {value}
            </Text>
            <Text
              variant="R12_16"
              weight="medium"
              className="uppercase tracking-widest! max-md:text-[10px]!"
            >
              {label}
            </Text>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

/* ------------------------------ enquiry forms ----------------------------- */

/* Same OTP check, CRM lead and thank-you redirect as the homepage's
   AdmissionEnquiryForm. `changeColor` is the light-on-red version used in the
   first form */
const EnquiryForm = ({ changeColor = false, className = "" }) => {
  const id = useId();
  const utmParams = useUtmParams();
  const otp = useOtpVerification({
    smsMessage:
      "Hello, ##OTP## is your One Time Password(OTP) for TIS This OTP is valid till 3mins.",
  });
  const [form, setForm] = useState({
    FirstName: "",
    Email: "",
    Course: "",
    State: "",
  });
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!otp.verified) return alert("Please Verify your Mobile Number");
    otp.setLoading(true);
    try {
      await saveLead({
        ...LEAD_BASE,
        ...form,
        MobileNumber: otp.mobileNumber,
        ...utmLeadFields(utmParams, {
          organicSource: 78,
          campaign: "Home Page Form",
        }),
      });
      window.location.href = `/boarding-school/admission-open/thank-you${utmParams}`;
    } catch {
      otp.setLoading(false);
      alert(SUBMIT_ERROR);
    }
  };

  const label = `block ${
    changeColor
      ? "text-[13px] font-medium"
      : "text-xs uppercase tracking-widest text-primary"
  }`;
  const input = `mt-1.5 w-full min-w-0 appearance-auto border px-3.5 py-3 text-sm font-normal normal-case tracking-normal max-md:text-base [&_option]:text-ink ${
    changeColor
      ? "rounded border-white/35 bg-white/10! text-white placeholder:text-white/75"
      : "border-ink/15 bg-white text-ink"
  }`;
  const otpButton =
    "shrink-0 cursor-pointer text-xs font-semibold normal-case tracking-normal underline underline-offset-3 disabled:cursor-not-allowed disabled:no-underline";

  return (
    <form
      onSubmit={onSubmit}
      className={`grid grid-cols-2 gap-x-3 gap-y-4 max-md:grid-cols-1 ${className}`}
    >
      <label className={label}>
        Parent’s name
        <input
          name="parent"
          required
          autoComplete="name"
          placeholder="Full name"
          value={form.FirstName}
          onChange={(e) => update("FirstName", e.target.value)}
          className={input}
        />
      </label>

      <div className={label}>
        <div className="flex justify-between gap-2">
          <label htmlFor={`${id}-mobile`}>Mobile</label>
          <button
            type="button"
            disabled={!otp.canSendOtp}
            onClick={otp.sendOtp}
            className={otpButton}
          >
            {otp.verified ? "Verified" : "Send OTP"}
          </button>
        </div>
        <div className="flex gap-2">
          <select
            aria-label="Country code"
            disabled={otp.verified}
            value={otp.countryCode}
            onChange={(e) => otp.setCountryCode(e.target.value)}
            className={`${input} w-20! shrink-0 px-2!`}
          >
            <CountryCodeOptions />
          </select>
          <input
            id={`${id}-mobile`}
            name="mobile"
            type="tel"
            required
            maxLength={10}
            autoComplete="tel-national"
            placeholder="Mobile number"
            disabled={otp.verified}
            value={otp.phoneNumber}
            onChange={(e) => otp.setPhoneNumber(e.target.value)}
            className={input}
          />
        </div>
      </div>

      {otp.isOtpSent && !otp.verified && (
        <div className={`${label} md:col-span-2`}>
          <div className="flex justify-between gap-2">
            <label htmlFor={`${id}-otp`}>Enter OTP</label>
            <span className="flex gap-4">
              <button
                type="button"
                onClick={otp.resendOtp}
                className={otpButton}
              >
                Resend OTP
              </button>
              <button
                type="button"
                onClick={otp.verifyOtp}
                className={otpButton}
              >
                Verify OTP
              </button>
            </span>
          </div>
          <input
            id={`${id}-otp`}
            name="otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter OTP"
            value={otp.otp}
            onChange={(e) => otp.setOtp(e.target.value)}
            className={input}
          />
        </div>
      )}

      <label className={`${label} md:col-span-2`}>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@email.com (optional)"
          value={form.Email}
          onChange={(e) => update("Email", e.target.value)}
          className={input}
        />
      </label>

      <label className={label}>
        Seeking admission to
        <select
          name="class"
          required
          value={form.Course}
          onChange={(e) => update("Course", Number(e.target.value) || "")}
          className={input}
        >
          <ClassOptions />
        </select>
      </label>
      <label className={label}>
        Where are you based?
        <select
          name="state"
          required
          value={form.State}
          onChange={(e) => update("State", Number(e.target.value) || "")}
          className={input}
        >
          <StateOptions placeholder="Select location" />
        </select>
      </label>
      <label
        className={`flex items-start gap-2.5 text-xs md:col-span-2 ${changeColor ? "" : "text-primary"}`}
      >
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
          className="mt-0.5 accent-gold"
        />
        I agree to be contacted by the TIS admissions team regarding this
        enquiry.
      </label>
      <Button
        type="submit"
        variant={changeColor ? "white" : "red"}
        className={`min-h-13 md:col-span-2 max-md:w-full ${changeColor ? "min-w-63 justify-self-center" : "w-full"}`}
      >
        Request a call back
      </Button>
      <Text
        variant="R12_16"
        className={`md:col-span-2 max-md:text-center ${changeColor ? "text-white!" : "text-primary!"}`}
      >
        Or message us directly on{" "}
        <a href={WHATSAPP} className="underline underline-offset-3">
          WhatsApp
        </a>{" "}
        at +91-9837983791
      </Text>
      {/* In <body>, because Reveal's transform would trap a fixed overlay */}
      {otp.loading && createPortal(<FormLoadingOverlay />, document.body)}
    </form>
  );
};

const CONTACTS = [
  {
    icon: FiPhone,
    label: "Admissions helpline",
    text: "+91-9837983791",
    href: PHONE,
  },
  { icon: FiMail, label: "Email", text: "info@tis.edu.in", href: MAIL },
  { icon: FiMapPin, label: "Visit", text: ADDRESS },
];

const CONTACT_BUTTON =
  "flex-1 rounded-xs border border-primary px-2 py-3 text-[11px] font-semibold max-md:text-xs";

const HeroEnquiry = () => {
  const [open, setOpen] = useState(false); // phones only: the form starts folded
  return (
    <section id="contact" aria-label="Contact and enquiry">
      <Container className="max-md:px-2.5!">
        <Reveal className="grid grid-cols-[360px_1fr] overflow-hidden rounded-md border-8 border-paper bg-paper shadow-[0_28px_65px_rgba(112,5,30,.22)] max-lg:grid-cols-1 max-md:border-[5px]">
          <div className="p-8 max-md:px-4 max-md:py-5 max-md:text-center">
            <Text
              as="h3"
              variant="R32_40"
              color="primary"
              className="mb-5 uppercase max-md:mb-4 max-md:text-[27px]!"
            >
              Contact Us.
            </Text>
            {CONTACTS.map(({ icon: Icon, label, text, href }) => {
              const Value = href ? "a" : "span";
              return (
                <div key={label} className="mb-4 flex gap-3.5 max-md:block">
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 size-4.5 shrink-0 text-primary max-md:hidden"
                  />
                  <div className="text-[13px] leading-normal">
                    <span
                      className={`max-md:block max-md:text-[11px] max-md:uppercase max-md:tracking-widest max-md:text-muted ${href === PHONE ? "" : "md:sr-only"}`}
                    >
                      {label}
                      <span className="max-md:hidden">: </span>
                    </span>
                    <Value
                      href={href}
                      className={`max-md:mx-auto max-md:block max-md:max-w-65 max-md:font-serif max-md:text-primary ${href ? "hover:text-primary max-md:text-[22px]" : "max-md:text-base"}`}
                    >
                      {text}
                    </Value>
                  </div>
                </div>
              );
            })}
            <div className="mt-6 flex gap-2.5 max-md:mt-5">
              <LinkButton
                href={PHONE}
                className={`bg-primary text-white hover:bg-dark-red ${CONTACT_BUTTON}`}
              >
                Call Admissions
              </LinkButton>
              <LinkButton
                href={WHATSAPP}
                target="_blank"
                className={`text-primary hover:bg-cream ${CONTACT_BUTTON}`}
              >
                Chat on WhatsApp
              </LinkButton>
            </div>
          </div>

          <div className="bg-primary px-10 py-8 text-white max-md:p-0">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="contact-form"
              onClick={() => setOpen(!open)}
              className="relative w-full py-3.5 text-lg font-medium md:hidden"
            >
              Enquire Now
              <span aria-hidden="true" className="absolute right-5">
                {open ? "−" : "+"}
              </span>
            </button>
            <div
              id="contact-form"
              className={`max-md:px-4 max-md:pb-6 ${open ? "" : "max-md:hidden"}`}
            >
              <Text
                as="h3"
                variant="R32_40"
                color="white"
                className="mx-auto mb-6 w-fit uppercase tracking-[.04em]! after:mx-auto after:mt-1.5 after:block after:h-0.5 after:w-3/5 after:bg-gold max-md:text-center"
              >
                Let’s Talk Admissions
              </Text>
              <EnquiryForm changeColor />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

/* --------------------------------- welcome -------------------------------- */

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (k) => 1 - (1 - k) ** 3;

/* Campus painting revealed through a growing, soft-edged wash as the section scrolls in */
const Welcome = () => {
  const id = useId().replace(/:/g, "");
  const section = useRef(null);
  const circle = useRef(null);

  useEffect(() => {
    const el = section.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const paint = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const end = Math.max(90, vh - height);
      const p = reduce.matches ? 1 : clamp((vh - top) / (vh - end));

      circle.current.setAttribute("r", String(1440 * p ** 1.22));
      el.querySelectorAll("[data-drop]").forEach((item) => {
        const [from, to] = item.dataset.drop.split(",").map(Number);
        const k = clamp((p - from) / (to - from));
        item.style.opacity = Math.min(1, k * 4);
        item.style.translate = `0 ${-28 * (1 - ease(k))}px`;
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(paint);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section ref={section} id="welcome">
      <Container
        variant="padding2"
        className="relative flex min-h-170 items-center max-lg:min-h-0 max-lg:flex-col max-lg:gap-6"
      >
        <div className="relative z-2 max-w-200 lg:pl-12 max-lg:text-center">
          <Text
            variant="R32_40"
            color="primary"
            data-drop="0,0.32"
            className="font-serif uppercase tracking-[.07em]! max-md:text-[19px]! max-md:leading-6!"
          >
            Welcome to
          </Text>
          <Text
            as="h2"
            variant="R56_64"
            color="dark-red"
            data-drop="0.03,0.38"
            className="uppercase tracking-[.02em]! xl:whitespace-nowrap! max-md:text-[30px]! max-md:leading-9!"
          >
            Tulas International School
          </Text>
          <Text
            variant="M16_24"
            weight="regular"
            data-drop="0.1,0.46"
            className="mt-10 md:text-lg! md:leading-8! max-md:mt-3"
          >
            <strong className="border-b border-gold font-semibold max-md:mx-auto max-md:mb-1 max-md:block max-md:w-fit">
              Education extends beyond the classroom.
            </strong>{" "}
            Since 2013, students in Classes IV–XII have learned and lived
            together at Tulas International School in Dehradun, combining
            academic study with the responsibilities, friendships and
            experiences of residential school life.
          </Text>
          <LinkButton
            href="/about-tis/about-management/"
            useImage="right"
            className="mt-12 border-b-2 border-primary pb-2 text-[17px] hover:text-primary max-md:mt-5 max-md:text-[15px]"
          >
            Meet the School Leadership
          </LinkButton>
        </div>
        <svg
          viewBox="0 0 1058 599"
          role="img"
          aria-label="Watercolour illustration of the Tulas International School campus and sports grounds"
          className="h-auto lg:absolute lg:right-6 lg:top-1/2 lg:w-[80%] lg:max-w-350 lg:-translate-y-1/2 lg:mask-[linear-gradient(90deg,transparent,rgba(0,0,0,.16)_28%,rgba(0,0,0,.36)_43%,#000_72%)] max-lg:w-[112%] max-lg:max-w-182"
        >
          <defs>
            <radialGradient id={`wash${id}`}>
              <stop offset=".6" stopColor="#fff" />
              <stop offset=".83" stopColor="#fff" stopOpacity=".38" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id={`mask${id}`}>
              <circle
                ref={circle}
                cx="529"
                cy="299"
                r="0"
                fill={`url(#wash${id})`}
              />
            </mask>
          </defs>
          <image
            href="/home-new/welcome-campus.webp"
            width="1058"
            height="599"
            mask={`url(#mask${id})`}
          />
        </svg>
      </Container>
    </section>
  );
};

/* -------------------------------- rankings -------------------------------- */

const AWARDS_URL = "/about-tis/awards-achievements/";
const INDIA_TODAY = ["india-today-logo", "India Today"];
const OUTLOOK = ["outlook-logo", "Outlook"];
const RANKINGS = [
  [4, "In India", INDIA_TODAY],
  [1, "In North India", OUTLOOK],
  [2, "In Uttarakhand", INDIA_TODAY],
  [1, "In Dehradun", INDIA_TODAY],
];

const Rankings = () => (
  <section
    aria-label="Tulas International School rankings"
    className="bg-charcoal text-paper"
  >
    <Container variant="padding2" className="text-center">
      <Reveal
        as={SecHeader}
        useCenter
        removeBr
        changeColor
        title="Among India’s"
        highlight="Top Boarding Schools."
      />
      <div className="mt-10 grid grid-cols-4 gap-y-7 max-lg:grid-cols-2 max-md:mt-7">
        {RANKINGS.map(([rank, place, [logo, brand]]) => (
          <Reveal
            as="article"
            key={place}
            aria-label={`Number ${rank} ${place}, ${brand} ranking`}
            className="flex flex-col items-center"
          >
            <div className="relative grid size-48 place-items-center max-md:size-37">
              <Image
                src="/home-new/ranking-laurel.webp"
                alt=""
                fill
                sizes="192px"
                className="object-contain"
              />
              <div className="relative -mt-2">
                <span className="block text-[11px] font-semibold uppercase tracking-[.17em] text-gold max-md:text-[10px]">
                  Ranked
                </span>
                <Text
                  as="strong"
                  variant="B63_67"
                  weight="regular"
                  color="paper"
                  className="font-serif tracking-tighter!"
                >
                  #{rank}
                </Text>
              </div>
            </div>
            <Text
              as="h3"
              variant="B24_28"
              weight="regular"
              color="paper"
              className="uppercase max-md:text-[17px]! max-md:leading-6!"
            >
              {place}
            </Text>
            <span className="relative mt-2.5 h-7 w-33 rounded-xs bg-paper max-md:h-6 max-md:w-27">
              <Image
                src={`/home-new/logos/${logo}.webp`}
                alt={brand}
                fill
                sizes="132px"
                className="object-contain px-3 py-1.5"
              />
            </span>
            <span aria-hidden="true" className="mt-3 h-0.5 w-9 bg-gold" />
          </Reveal>
        ))}
      </div>
      <Link
        href={AWARDS_URL}
        className="mt-8 inline-block text-xs font-medium text-gold underline underline-offset-4"
      >
        View awards and ranking details
      </Link>
    </Container>
  </section>
);

/* -------------------------------- 14 things ------------------------------- */

const FEATURES = [
  {
    image: "boarding-life",
    alt: "Boarding students sharing a cheerful moment together",
    title: "Boarding Life",
    stat: "24×7",
    label: "Residential Care",
    details:
      "Separate houses, mentors and routines help students feel at home.",
    cta: "See a day at TIS",
    href: "#day",
  },
  {
    image: "campus",
    alt: "Aerial view of the TIS campus and sports courts",
    title: "Campus",
    stat: "22 Acres",
    label: "Campus in Dehradun",
    details:
      "Our 22-acre Doon Valley campus offers room to learn, play and explore.",
    cta: "Ask about a tour",
    href: "#tour",
  },
  {
    image: "academics",
    alt: "Students working together during a science lesson",
    title: "Academics",
    stat: "CBSE",
    label: "Curriculum",
    details: "Projects, art and hands-on learning bring CBSE to life.",
    cta: "View CBSE affiliation",
    href: "/academics/affilation/",
  },
  {
    image: "personal-attention",
    alt: "Teacher providing individual guidance to a student",
    title: "Personal Attention",
    stat: "6:1",
    label: "Student–Teacher Ratio",
    details: "A 6:1 student–teacher ratio supports individual guidance.",
    cta: "Our house system",
    href: "/boarding-life/our-house-system/",
  },
  {
    image: "academic-enrichment",
    alt: "Teacher guiding a student in a practical science session",
    title: "Academic Enrichment",
    stat: "OLYMPIADS",
    label: "& Exam Preparation",
    details:
      "Olympiads and exam preparation help students challenge themselves.",
    cta: "Our teaching approach",
    href: "/academics/pedagogy/",
  },
  {
    image: "future-pathways",
    alt: "Student discussing study and career options with a counsellor",
    title: "Future Pathways",
    stat: "RASTAA",
    label: "Career Counselling",
    details:
      "RASTAA counselling helps students explore careers and study options.",
    cta: "Career counselling",
    href: "/academics/career-counselling/",
  },
  {
    image: "nutrition",
    alt: "Students enjoying lunch together",
    title: "Nutrition",
    stat: "5 MEALS",
    label: "Every Day",
    details:
      "Five vegetarian meals keep students nourished throughout the day.",
    cta: "Food & nutrition",
    href: "/boarding-life/food-and-nutrition/",
  },
  {
    image: "sports",
    alt: "A student playing volleyball on campus",
    title: "Sports",
    stat: "16+",
    label: "Sports",
    details: "Football, swimming and tennis build skills and teamwork.",
    cta: "Explore sports",
    href: "/beyond-academics/sports/",
  },
  {
    image: "health-and-wellness",
    alt: "A student practising yoga on the school grounds",
    title: "Health & Wellness",
    stat: "GYM & YOGA",
    details:
      "Gym sessions and yoga help students build fitness, balance and healthy habits.",
    cta: "Explore facilities",
    href: "/boarding-life/facilities/",
  },
  {
    image: "medical-attention",
    alt: "School medical staff attending to a student",
    position: "49% 48%",
    filter: "brightness(.95) contrast(.85) saturate(.78) sepia(.07)",
    title: "Medical Attention",
    stat: "24×7",
    label: "Medical Care",
    details:
      "Mentors, counselling and on-campus medical care offer daily support.",
    cta: "Explore medical care",
    href: "/boarding-life/facilities/",
  },
  {
    image: "innovation-and-clubs",
    alt: "Student working on robotics and electronics projects",
    title: "Innovation & Clubs",
    stat: "HANDS-ON",
    label: "Projects & Clubs",
    details: "Clubs and hands-on projects inspire creative problem-solving.",
    cta: "Visit the tinkering lab",
    href: "/awadh-tinkering-lab/",
  },
  {
    image: "library",
    alt: "Student reading at a library study table",
    title: "Library",
    stat: "25,000+",
    label: "Books",
    details: "A welcoming library encourages reading and curiosity.",
    cta: "Explore publications",
    href: "/academics/publications/",
  },
  {
    image: "music-and-dance",
    alt: "Boarding students singing together with guitars",
    title: "Music & Dance",
    stat: "MUSIC + ARTS",
    details: "Music, singing and dance inspire creative expression.",
    cta: "Discover clubs & societies",
    href: "/beyond-academics/clubs-and-societies/",
  },
  {
    image: "arts-and-creativity",
    alt: "Students creating pottery together",
    title: "Arts & Creativity",
    stat: "CREATE",
    label: "Ideas Come to Life",
    details: "Art and craft turn ideas into work students are proud of.",
    cta: "Explore celebrations",
    href: "/events/celebrations/",
  },
];

const Difference = () => (
  <section id="difference">
    <Container variant="padding2">
      <Reveal
        as={SecHeader}
        useCenter
        title="14 Things You’ll Find at"
        highlight="Tulas International School."
        highlightClassName="normal-case text-[.85em] text-primary"
        className="mb-6 max-md:mb-1"
      />
      <Carousel label="School features">
        {FEATURES.map((data, index) => (
          <ThingFeature key={data.title} data={data} index={index} />
        ))}
      </Carousel>
    </Container>
  </section>
);

/* ------------------------------- a day at tis ----------------------------- */

const DAY = [
  {
    time: "06:00",
    title: "Wake Up to a New Day",
    image: "/home-new/day/wake-up-to-a-new-day.webp",
    alt: "Students practising morning yoga outdoors",
    details: "Morning routines, breakfast with housemates and a fresh start.",
  },
  {
    time: "07:30",
    title: "Learn by Asking Questions",
    image: "/home-new/day/learn-by-asking-questions.webp",
    alt: "Student standing to ask a question in class",
    details:
      "Lessons blend discussion, practical activities and ideas beyond textbooks.",
  },
  {
    time: "16:00",
    title: "Find What You Love",
    image: "/home-new/day/find-what-you-love.webp",
    alt: "Students learning photography with a mentor",
    details: "Explore sports, clubs, music and the arts.",
  },
  {
    time: "18:30",
    title: "Study with Support",
    image: "/home-new/features/academic-enrichment.webp",
    alt: "Teacher guiding a student during a study session",
    details: "Work on assignments and revision with teachers on hand.",
  },
  {
    time: "21:00",
    title: "Dinner, Friends and Downtime",
    image: "/home-new/day/dinner-friends-and-downtime.webp",
    alt: "Friends spending time together around a laptop in the evening",
    details: "Share dinner, catch up with friends and wind down for the night.",
  },
];

const DayAtTis = () => (
  <section id="day" className="bg-charcoal">
    <Container variant="padding2">
      <Reveal
        as={SecHeader}
        useCenter
        removeBr
        changeColor
        title="A Day at"
        highlight="TIS"
        para="From first light to lights out."
        className="mb-3"
      />
      <Carousel changeColor label="A day at TIS">
        {DAY.map((moment) => (
          <DayCard key={moment.time} {...moment} />
        ))}
      </Carousel>
    </Container>
  </section>
);

/* ---------------------------------- film ---------------------------------- */

const Film = () => {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="film">
      <Container variant="padding2">
        <Reveal
          as={SecHeader}
          useCenter
          title="The school, in fifty seconds."
          className="mb-9 max-md:mb-6"
        />
        <Reveal className="relative mx-auto aspect-video max-w-330 bg-charcoal shadow-shadow1">
          {playing ? (
            <iframe
              src={`${VIDEO}&autoplay=1`}
              title="TIS school film"
              allow={VIMEO_ALLOW}
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="size-full border-0"
            />
          ) : (
            <button
              type="button"
              aria-label="Play the school film"
              onClick={() => setPlaying(true)}
              className="group relative size-full cursor-pointer"
            >
              <Image
                src="/home-new/film-poster.webp"
                alt=""
                fill
                sizes="(max-width: 767px) 100vw, 1320px"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
              <span className="absolute left-1/2 top-1/2 grid size-23 -translate-1/2 place-items-center rounded-full bg-white text-3xl text-primary outline outline-offset-4 outline-white/70 transition-transform group-hover:scale-105 max-md:size-17 max-md:text-2xl">
                <FiPlay fill="currentColor" className="ml-1" />
              </span>
              <Text
                as="span"
                variant="R12_16"
                color="white"
                className="absolute bottom-7 right-8 uppercase tracking-[.14em]! max-md:hidden"
              >
                Tulas International School
              </Text>
            </button>
          )}
        </Reveal>
      </Container>
    </section>
  );
};

/* --------------------------------- sports --------------------------------- */

/* [file, name, photo position, filter, fit] */
const SPORTS = [
  ["cricket", "Cricket", "0% 50%"],
  ["football", "Football", "50% 47%"],
  ["basketball", "Basketball", "0% 48%"],
  [
    "volleyball",
    "Volleyball",
    "48% 50%",
    "brightness(1.22) contrast(1.27) saturate(1.23)",
  ],
  ["swimming", "Swimming", "53% 50%"],
  ["lawn-tennis", "Lawn Tennis"],
  ["squash", "Squash", "38% 50%"],
  ["badminton", "Badminton", "53% 50%"],
  ["table-tennis", "Table Tennis", "0% 50%"],
  [
    "taekwondo",
    "Taekwondo",
    "50% 50%",
    "brightness(1.13) contrast(1.12) saturate(1.10)",
    "object-contain",
  ],
  [
    "horse-riding",
    "Horse Riding",
    "70% 48%",
    "brightness(1.22) contrast(1.27) saturate(1.23)",
  ],
  ["shooting-range", "Shooting Range", "100% 50%"],
  ["cycling", "Cycling"],
  ["hockey", "Hockey", "47% 50%"],
  [
    "billiards",
    "Billiards",
    "55% 52%",
    "brightness(1.13) contrast(1.12) saturate(1.10)",
  ],
  ["archery", "Archery", "100% 50%"],
];

const Sports = () => (
  <section id="sports" className="bg-primary">
    <Container variant="padding2" className="text-center">
      <Reveal
        as={SecHeader}
        useCenter
        removeBr
        changeColor
        title="One Campus."
        highlight="16+ Sports."
        para="From first tries to serious competition, students can find their game across fields, courts, the pool and the shooting range."
        className="mb-8 max-md:mb-2"
      />
      <Carousel
        changeColor
        label="Sports"
        className="lg:mx-0! lg:grid lg:grid-cols-8 lg:gap-x-4.5 lg:gap-y-7 lg:overflow-visible lg:px-0!"
      >
        {SPORTS.map(([file, name, position, filter, fit]) => (
          <Reveal
            as="figure"
            key={file}
            className="shrink-0 snap-start bg-paper p-1.5 pb-0 odd:rotate-[-1.4deg] even:rotate-[1.4deg] max-lg:w-39"
          >
            <div className="relative aspect-4/5 overflow-hidden bg-white">
              <Image
                src={`/home-new/sports/${file}.webp`}
                alt=""
                fill
                sizes="160px"
                style={{ objectPosition: position, filter }}
                className={fit || "object-cover"}
              />
            </div>
            <figcaption className="grid min-h-13 place-items-center text-[15px] uppercase leading-tight text-dark-red">
              {name}
            </figcaption>
          </Reveal>
        ))}
      </Carousel>
      <LinkButton
        variant="white"
        href="/beyond-academics/sports/"
        className="mt-4"
      >
        Explore sports
      </LinkButton>
    </Container>
  </section>
);

/* --------------------------------- parents -------------------------------- */

const PARENT_VIDEOS = "https://tis.edu.in/#:~:text=From%20The%20Parents";

const VOICES = [
  {
    video: "Why would you recommend TIS to other parents?",
    image: "video-why-recommend-tis",
    length: "0:54",
  },
  {
    quote:
      "I would like to convey a big thanks to the Management and Teachers of Tulas International School for taking good care of my son.",
    name: "Tashi Tsering",
    relation: "Father of Jigmet Skaldon",
    image: "tashi-tsering",
  },
  {
    quote:
      "Tulas gives a comprehensive environment for our child to grow. The sports, academics and extra-curricular activities have helped Krishna in knowing himself better.",
    name: "Namita Agarwal",
    relation: "Mother of Krishna Agarwal",
    image: "namita-agarwal",
  },
  {
    video: "Parent testimonial",
    image: "video-parent-testimonial",
    length: "0:22",
  },
  {
    quote:
      "Our experience is very amazing with school. Staff is very cooperative and supportive. Our son always admires the school whenever we talk with him.",
    name: "Sandeep Kumar",
    relation: "Father of Aryan",
    image: "sandeep-kumar",
  },
  {
    summary:
      "Happy with her son’s experience, the teachers and the availability of Shweta Ma’am whenever support is needed.",
    name: "Pinky Sharma",
    relation: "Mother of Swastik Sharma",
    image: "pinky-sharma",
  },
  {
    video: "What about the educational growth in TIS?",
    image: "video-educational-growth",
    length: "0:54",
  },
  {
    quote:
      "TIS gives children excellent exposure and a well-planned academic experience.",
    name: "Suresh Kumar",
    relation: "Father of Aditya Kumar",
    image: "suresh-kumar",
  },
  {
    summary:
      "Appreciates the helpfulness of Robin Sir and Shweta Ma’am and the teachers’ dedication to academics.",
    name: "Mrs Urja Bhayani",
    relation: "Mother of Shikha & Samarth Bhayani",
    image: "mrs-urja-bhayani",
  },
  {
    summary:
      "Highlights the importance of safety, health, hygiene, academics, extracurricular opportunities and self-discipline when choosing a boarding school.",
    name: "Amit Agrawal",
    relation: "Father of Samruddhi Agrawal",
    image: "amit-agrawal",
  },
  {
    quote:
      "It has been a wonderful journey for my daughter. The boarding facilities are excellent.",
    name: "Ashu Arora",
    relation: "Mother of Manisha Changrani",
    image: "ashu-arora",
  },
  {
    quote:
      "We’re happy with the education, sports and recreational facilities at TIS.",
    name: "Gulabdas Gupta",
    relation: "Father of Annika Gulabdas Gupta",
    image: "gulabdas-gupta",
  },
  {
    summary:
      "His visit to the campus reassured him that TIS was the right environment for his son.",
    name: "Selendra K. Ajmera",
    relation: "Father of Aman Ajmera",
    image: "selendra-k-ajmera",
  },
];

const VOICE_CARD =
  "w-[calc((100%-56px)/3)] shrink-0 snap-start border border-primary/12 bg-[#f8f2ee] max-lg:w-[calc((100%-28px)/2)] max-md:w-[84vw]";

const VideoVoice = ({ video, image, length }) => (
  <article className={`flex gap-4 p-2.5 ${VOICE_CARD}`}>
    <a
      href={PARENT_VIDEOS}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch: ${video}`}
      className="relative aspect-9/16 h-77 max-h-full shrink-0 overflow-hidden bg-charcoal max-md:h-55"
    >
      <Image
        src={`/home-new/parents/${image}.webp`}
        alt=""
        fill
        sizes="175px"
        className="object-cover"
      />
      <span className="absolute left-1/2 top-1/2 grid size-10 -translate-1/2 place-items-center rounded-full border border-white bg-primary text-white">
        <FiPlay fill="currentColor" />
      </span>
      <span className="absolute bottom-2 right-2 bg-black/60 px-1.5 text-[11px] text-white">
        {length}
      </span>
    </a>
    <div className="flex flex-col items-start justify-center gap-2.5">
      <Text variant="S12_16" color="primary" className="text-[10px]! uppercase">
        Video testimonial
      </Text>
      <Text
        as="h3"
        variant="R20_28"
        color="dark-red"
        className="max-md:text-lg! max-md:leading-6!"
      >
        {video}
      </Text>
      <a
        href={PARENT_VIDEOS}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-medium text-primary underline underline-offset-3"
      >
        Watch on TIS website ↗
      </a>
    </div>
  </article>
);

const ReviewVoice = ({ quote, summary, name, relation, image }) => (
  <figure
    className={`flex min-h-82 flex-col p-6 max-md:min-h-0 max-md:p-4.5 ${VOICE_CARD}`}
  >
    <Text variant="S12_16" color="primary" className="text-[10px]! uppercase">
      {quote ? "Google review" : "Review summary"}
    </Text>
    <Text
      as={quote ? "blockquote" : "p"}
      variant="R16_24"
      color="ink"
      className="mb-5 mt-3 max-md:text-[15px]!"
    >
      {quote && (
        <span
          aria-hidden="true"
          className="mr-1 font-serif text-3xl leading-0 text-primary"
        >
          “
        </span>
      )}
      {quote || summary}
    </Text>
    <figcaption className="mt-auto flex items-center gap-2.5 border-t border-primary/12 pt-3">
      <Image
        src={`/home-new/parents/${image}.webp`}
        alt=""
        width={44}
        height={44}
        className="rounded-full"
      />
      <span className="text-[13px] font-semibold tracking-widest text-dark-red">
        {name}
        <span className="block text-[11px] font-normal tracking-normal text-muted">
          {relation}
        </span>
      </span>
    </figcaption>
  </figure>
);

const Voices = () => (
  <section id="voices">
    <Container variant="padding2" className="text-center">
      <Reveal
        as={SecHeader}
        useCenter
        title="What Parents Say About TIS."
        para="Parents share what TIS teachers, boarding life and opportunities have meant for their children."
        paraClassName="text-muted!"
        className="mb-4 max-md:mb-1"
      />
      <Carousel label="Parent testimonials" className="text-left">
        {VOICES.map((voice) =>
          voice.video ? (
            <VideoVoice key={voice.image} {...voice} />
          ) : (
            <ReviewVoice key={voice.image} {...voice} />
          ),
        )}
      </Carousel>
      <a
        href="https://tis.edu.in/#:~:text=Google%20Reviews"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-block text-xs font-medium text-primary underline underline-offset-3"
      >
        Read the original Google reviews ↗
      </a>
    </Container>
  </section>
);

/* ----------------------------- awards and events -------------------------- */

/* On phones the rail becomes a grid of four cards */
const PHONE_GRID =
  "max-md:grid max-md:grid-cols-2 max-md:overflow-visible max-md:[&>*]:w-auto max-md:[&>:nth-child(n+5)]:hidden";

const ViewAll = ({ href, children }) => (
  <div className="text-center md:hidden">
    <LinkButton variant="red" href={href}>
      {children}
    </LinkButton>
  </div>
);

const AWARDS = [
  {
    image: "top-10-best-boarding-schools-of-india",
    title: "Top 10 Boarding Schools in India",
    copy: "Listed by Education Today in its boarding-school rankings.",
  },
  {
    image: "best-boarding-school-in-uttarakhand",
    title: "Best Boarding School in Uttarakhand",
    copy: "Presented by Kirron Kher.",
  },
  {
    image: "uttarakhand-icon-awards",
    title: "Uttarakhand Icon Awards",
    copy: "Presented to Tulas International for educational excellence.",
  },
];

const Awards = () => (
  <section id="awards">
    <Container variant="padding2">
      <Reveal
        as={SecHeader}
        useCenter
        title="Recognised for Excellence."
        para="Selected rankings and recognitions TIS has received over the years."
        className="mb-4 max-md:mb-1"
      />
      <Carousel label="Awards" className={PHONE_GRID}>
        <Reveal
          as="article"
          aria-label="Careers360 AAAA+ rating for residential schools, 2024"
          className="flex w-115 shrink-0 rotate-[-1.2deg] snap-start flex-col items-center justify-center bg-primary p-6 pb-12 text-center text-paper [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-22px),0_100%)] max-md:px-3"
        >
          <span className="border border-gold/50 px-2.5 py-1.5 text-[10px] font-semibold uppercase leading-none tracking-widest text-gold max-md:hidden">
            Careers360 · 2024
          </span>
          <Text
            as="strong"
            variant="B63_67"
            weight="regular"
            color="paper"
            className="mt-4 font-serif"
          >
            AAAA+
          </Text>
          <span aria-hidden="true" className="mb-10 mt-4 h-0.5 w-9 bg-gold" />
          <Text
            as="h3"
            variant="B24_28"
            weight="regular"
            color="paper"
            className="max-md:text-[15px]! max-md:leading-tight!"
          >
            Residential School Rating
          </Text>
          <Text
            variant="R16_24"
            color="paper"
            className="mt-2 max-md:text-sm! max-md:leading-normal!"
          >
            Careers360 rating for residential schools, 2024.
          </Text>
        </Reveal>
        {AWARDS.map(({ image, title, copy }) => (
          <PhotoCard
            key={image}
            contain
            image={`/home-new/awards/${image}.webp`}
            alt={title}
            title={title}
            copy={copy}
            cta="View Award Details"
            href={AWARDS_URL}
          />
        ))}
      </Carousel>
      <ViewAll href={AWARDS_URL}>View all awards</ViewAll>
    </Container>
  </section>
);

/* [file, title, button, link, photo position] */
const EVENTS = [
  [
    "annual-sports-day",
    "Annual Sports Day",
    "Relive the Action",
    "https://garhwalpost.in/tulas-international-school-hosts-11th-annual-sports-day/",
    "50% 45%",
  ],
  [
    "confluence-annual-cultural-fest",
    "Confluence: Annual Cultural Fest",
    "Explore the Fest",
    "/events/confluence/",
  ],
  [
    "founders-day",
    "Founder’s Day",
    "Discover the Tradition",
    "/events/founders-day/",
  ],
  [
    "38th-national-games-torch-relay",
    "38th National Games Torch Relay",
    "See the Highlights",
    "/events/national-games/",
  ],
  [
    "inter-house-folk-dance-competition",
    "Inter-House Folk Dance Competition",
    "Watch the Performances",
    "/events/celebrations/",
  ],
  [
    "ashirwad-ceremony",
    "Ashirwad Ceremony",
    "Discover the Ceremony",
    "/events/celebrations/",
    "55% 47%",
  ],
];

const Events = () => (
  <section id="campus">
    <Container variant="padding2">
      <Reveal
        as={SecHeader}
        useCenter
        title="Events at TIS"
        para="Sports Day, Confluence and Founder’s Day bring competition, performance and celebration to the school calendar."
        className="mb-4 max-md:mb-1"
      />
      <Carousel label="Events" className={PHONE_GRID}>
        {EVENTS.map(([file, title, cta, href, position], i) => (
          <PhotoCard
            key={file}
            image={`/home-new/events/${file}.webp`}
            alt={title}
            position={position}
            title={
              <span className="text-ink">
                <b className="mr-2 font-sans text-[10px] font-normal tracking-widest text-primary">
                  {String(i + 1).padStart(2, "0")}
                </b>
                {title}
              </span>
            }
            cta={cta}
            href={href}
          />
        ))}
      </Carousel>
      <ViewAll href="/events/celebrations/">View all events</ViewAll>
    </Container>
  </section>
);

/* --------------------------------- guests --------------------------------- */

/* [file, field, name, about] */
const GUESTS = [
  [
    "sakshi-malik",
    "Wrestling",
    "Sakshi Malik",
    "Rio Olympic bronze medallist, Commonwealth Games silver medallist, Khel Ratna and Padma Shri awardee.",
  ],
  [
    "vishesh-bhriguvanshi",
    "Basketball",
    "Vishesh Bhriguvanshi",
    "Indian basketball captain and 2008 Asian Beach Games 3×3 gold medallist.",
  ],
  [
    "prakashi-chandro-tomar",
    "Shooting",
    "Prakashi & Chandro Tomar",
    "National shooting champions known as the Shooter Dadis; their story inspired Saand Ki Aankh.",
  ],
  [
    "abhishek-verma",
    "Archery",
    "Abhishek Verma",
    "Arjuna Award recipient and Asian Games gold medallist in compound archery.",
  ],
  [
    "aditi-gopichand-swami",
    "Archery",
    "Aditi Gopichand Swami",
    "World champion in compound archery and Arjuna Award recipient.",
  ],
  [
    "jeevan-jyot-singh-teja",
    "Archery",
    "Jeevan Jyot Singh Teja",
    "Archery coach honoured with the Dronacharya Award in 2022.",
  ],
  [
    "ojas-pravin-deotale",
    "Archery",
    "Ojas Pravin Deotale",
    "World champion in compound archery and 2023 Arjuna Award recipient.",
  ],
  [
    "rajat-chauhan",
    "Archery",
    "Rajat Chauhan",
    "Indian compound archer and 2016 Arjuna Award recipient.",
  ],
  [
    "devendra-singh-bisht",
    "Football",
    "Devendra Singh Bisht",
    "Selector for the Indian under-18 school football team.",
  ],
  ["manish-metani", "Football", "Manish Metani", "Indian football player."],
  [
    "saurabh-joshi",
    "Digital creator",
    "Saurabh Joshi",
    "Popular YouTube vlogger and digital creator.",
  ],
  [
    "arushi-nishank",
    "Arts & environment",
    "Arushi Nishank",
    "Kathak dancer, actor, producer, environmental advocate and Sparsh Ganga national convener.",
  ],
  [
    "laxmi-agarwal",
    "Social impact",
    "Laxmi Agarwal",
    "Women’s empowerment advocate and founder of the Laxmi Foundation; her story inspired Chhapaak.",
  ],
  [
    "dhan-singh-rawat",
    "Public service",
    "Dhan Singh Rawat",
    "Education Minister, Uttarakhand.",
  ],
  [
    "trivendra-singh-rawat",
    "Public service",
    "Trivendra Singh Rawat",
    "Member of Parliament and former Chief Minister of Uttarakhand.",
  ],
  [
    "subodh-uniyal",
    "Public service",
    "Subodh Uniyal",
    "Uttarakhand minister associated with technical education and forests.",
  ],
  [
    "dr-ramesh-pokhriyal-nishank",
    "Public service",
    "Dr Ramesh Pokhriyal Nishank",
    "Former Union Education Minister and former Chief Minister of Uttarakhand.",
  ],
  [
    "bhagat-singh-koshyari",
    "Public service",
    "Bhagat Singh Koshyari",
    "Former Governor of Maharashtra and Goa, and former Chief Minister of Uttarakhand.",
  ],
  [
    "dharmendra-pradhan",
    "Public service",
    "Dharmendra Pradhan",
    "Union Education Minister.",
  ],
  [
    "anurag-tripathi",
    "Education",
    "Anurag Tripathi",
    "CBSE Secretary, as listed by TIS.",
  ],
  [
    "arvind-pandey",
    "Public service",
    "Arvind Pandey",
    "MLA and former Education Minister of Uttarakhand.",
  ],
  [
    "namami-bansal",
    "Administration",
    "Namami Bansal",
    "IAS officer and Municipal Commissioner, as listed by TIS.",
  ],
  [
    "abhinav-kumar",
    "Police leadership",
    "Abhinav Kumar",
    "Additional Director General and former DGP of Uttarakhand.",
  ],
  [
    "janmejaya-khanduri",
    "Police leadership",
    "Janmejaya Khanduri",
    "Inspector General, Dehradun, as listed by TIS.",
  ],
  [
    "ashok-kumar",
    "Police leadership",
    "Ashok Kumar",
    "Former Director General of Police, Uttarakhand.",
  ],
  [
    "amit-kumar-sinha",
    "Administration",
    "Amit Kumar Sinha",
    "ADG and Principal Secretary for Sports, as listed by TIS.",
  ],
  [
    "sunil-uniyal-gama",
    "Public service",
    "Sunil Uniyal Gama",
    "Former Mayor of Dehradun.",
  ],
  [
    "sahdev-singh-pundir",
    "Public service",
    "Sahdev Singh Pundir",
    "MLA, Sahaspur.",
  ],
];

const Guests = () => (
  <section id="guests">
    <Container variant="padding2" className="text-center">
      <Reveal
        as={SecHeader}
        useCenter
        title="Influential Personalities on Campus."
        para="Athletes, artists, public figures and education leaders share their journeys, showing students different paths to achievement."
        paraClassName="text-muted!"
        className="mb-4 max-md:mb-1"
      />
      <Carousel
        label="Influential personalities"
        className="gap-5! text-left max-md:gap-3!"
      >
        {GUESTS.map(([file, field, name, about]) => (
          <PhotoCard
            key={file}
            tilt={false}
            image={`/home-new/guests/${file}.webp`}
            alt={`${name} at TIS`}
            position="50% 39%"
            tag={field}
            title={name}
            copy={about}
            className="w-79 max-md:w-43"
          />
        ))}
      </Carousel>
      <LinkButton
        variant="red"
        href="https://tis.edu.in/#:~:text=Influential%20Personalities%20On%20Campus"
        className="mt-7"
      >
        Explore all personalities
      </LinkButton>
    </Container>
  </section>
);

/* ---------------------------- global pathways ----------------------------- */

const PARTNERS = [
  ["trinity-college-london", "Trinity College London", "Speech, drama & music"],
  ["inseec-u", "INSEEC Business School", "France · Higher education"],
  [
    "university-highlands-islands",
    "University of the Highlands and Islands",
    "Scotland, UK",
  ],
  [
    "asian-academy-of-aeronautics",
    "Asian Academy of Aeronautics",
    "Aviation & aerospace",
  ],
  [
    "universidad-autonoma-de-chile",
    "Universidad Autónoma de Chile",
    "Research & exchange",
  ],
  ["universitat-andorra", "Universitat d’Andorra", "European partner link"],
];
const DESTINATIONS = [
  "University of Texas · USA",
  "University of Swansea · UK",
  "Nova Scotia College · Canada",
  "Canberra Business College · Australia",
  "Middlesex University · Dubai",
  "Karaganda Medical University",
];

const GlobalPathways = () => (
  <section id="global" className="bg-cream">
    <Container variant="padding2">
      <Reveal
        as={SecHeader}
        useCenter
        title="A World of Opportunity."
        para="International institutions, study pathways and language-exam preparation introduce students to options beyond India."
        paraClassName="max-w-140! text-ink!"
        className="mb-12 max-md:mb-8"
      />
      <Reveal className="border-t-3 border-dark-red bg-paper p-12 shadow-[0_18px_42px_rgba(112,5,30,.06)] max-md:px-4.5 max-md:py-6">
        <div className="flex gap-18 border-b border-primary/15 pb-6 max-md:justify-around max-md:gap-4 max-md:text-center">
          {[
            ["12+", "Global collaborations"],
            ["3+", "Language exams"],
          ].map(([value, label]) => (
            <Text key={label} variant="R14_20" color="ink">
              <span className="mr-2.5 font-serif text-[40px] leading-none text-primary max-md:mb-1 max-md:mr-0 max-md:block max-md:text-[29px]">
                {value}
              </span>
              {label}
            </Text>
          ))}
        </div>
        <div className="mt-9 grid grid-cols-[1.35fr_1fr] gap-14 max-lg:grid-cols-1 max-md:mt-7 max-md:gap-8 max-md:text-center">
          <div className="lg:border-r lg:border-primary/15 lg:pr-14">
            <Text
              as="h3"
              variant="R32_40"
              color="primary"
              className="uppercase max-md:text-2xl! max-md:leading-7!"
            >
              International Institutions & Programmes
            </Text>
            <Text variant="R16_24" color="ink" className="mt-2 max-md:text-sm!">
              Institutions and programmes featured in the school’s international
              learning activities.
            </Text>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 border-t border-primary/15 text-left max-md:grid-cols-1">
              {PARTNERS.map(([file, name, note]) => (
                <li
                  key={file}
                  className="flex items-center gap-3 border-b border-primary/15 py-3.5"
                >
                  <span className="relative h-15 w-26 shrink-0 border border-primary/12 bg-white max-md:w-22.5">
                    <Image
                      src={`/home-new/logos/${file}.webp`}
                      alt=""
                      fill
                      sizes="104px"
                      className="object-contain p-1.5"
                    />
                  </span>
                  <span className="text-[13px] font-semibold leading-snug max-md:text-sm">
                    {name}
                    <span className="mt-1 block text-[11px] font-normal text-muted max-md:text-[13px]">
                      {note}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Text
              as="h3"
              variant="R32_40"
              color="primary"
              className="uppercase max-md:text-2xl! max-md:leading-7!"
            >
              Think Beyond Borders
            </Text>
            <Text variant="R16_24" color="ink" className="mt-2 max-md:text-sm!">
              An introduction to possible higher-education destinations across
              Europe, North America, Australia and the Middle East.
            </Text>
            <ul className="my-5 flex flex-wrap gap-2 max-md:grid max-md:grid-cols-2">
              {DESTINATIONS.map((name) => (
                <li
                  key={name}
                  className="grid place-items-center border border-primary/20 px-2.5 py-1.5 text-[11px] max-md:text-[13px] max-md:leading-snug"
                >
                  {name}
                </li>
              ))}
            </ul>
            <a
              href="#enquire"
              className="border-b border-primary pb-1 text-xs font-medium uppercase tracking-widest text-primary"
            >
              Ask about study pathways
            </a>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between gap-4 border-l-3 border-gold bg-cream px-6 py-5 max-md:justify-center max-md:text-center">
          <Text variant="R14_20" color="ink">
            Preparation for DELE (Spanish), JLPT (Japanese) and TOEFL (English)
            examinations.
          </Text>
          <Text
            variant="R20_28"
            color="primary"
            className="shrink-0 font-serif max-md:hidden"
          >
            3+ exams
          </Text>
        </div>
      </Reveal>
    </Container>
  </section>
);

/* ---------------------------------- tour ---------------------------------- */

const Tour = () => (
  <section id="tour" className="relative overflow-hidden bg-primary">
    <div
      aria-hidden="true"
      className="absolute inset-y-0 right-0 w-[58%] mask-[linear-gradient(90deg,transparent,#000_70%)] max-md:w-full max-md:opacity-45"
    >
      <Image
        src="/home-new/virtual-tour.webp"
        alt=""
        fill
        sizes="(max-width: 767px) 100vw, 60vw"
        className="object-cover object-[50%_52%] opacity-70"
      />
    </div>
    <Container variant="padding2" className="relative">
      <Reveal className="max-w-160 max-md:mx-auto max-md:flex max-md:flex-col max-md:items-center max-md:text-center">
        <SecHeader
          changeColor
          title="Explore TIS,"
          highlight="from anywhere."
          highlightClassName="not-italic"
          para="Ask our admissions team about viewing classrooms, labs, boarding houses and sports facilities remotely."
          className="mb-6 max-md:items-center"
        />
        <LinkButton variant="white" href="#enquire">
          Enquire About a Virtual Tour
        </LinkButton>
      </Reveal>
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
    "Enquiries are welcome for Classes IV–XII. Please confirm the current intake and availability for each class with admissions.",
  ],
  [
    "How can we understand the full cost?",
    "Request the current fee schedule from admissions to review tuition, boarding, dining and other applicable charges.",
  ],
];

const Faq = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-cream">
      <Container
        variant="padding2"
        className="grid grid-cols-[1fr_1.35fr] items-start gap-25 max-lg:grid-cols-1 max-lg:gap-8"
      >
        <Reveal className="flex flex-col items-start max-md:items-center max-md:text-center">
          <SecHeader
            title="Choosing a Boarding School? Start Here."
            para="Get clear answers about student wellbeing, academics, boarding and fees."
            className="mb-6 max-md:items-center"
          />
          <LinkButton variant="red" href="#enquire">
            Talk to admissions
          </LinkButton>
        </Reveal>
        <div className="border-t border-primary/25">
          {FAQS.map(([question, answer], i) => (
            <div key={question} className="border-b border-primary/25">
              <Text as="h3" variant="R20_28" color="primary">
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-5 py-5.5 text-left uppercase max-md:py-4.5"
                >
                  {question}
                  <span aria-hidden="true" className="font-sans">
                    {open === i ? "−" : "+"}
                  </span>
                </button>
              </Text>
              <Text
                id={`faq-${i}`}
                hidden={open !== i}
                variant="R16_24"
                color="ink"
                className="pb-6"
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

const Enquire = () => (
  <section id="enquire" className="bg-primary text-white">
    <Container
      variant="padding2"
      className="grid grid-cols-2 items-center gap-25 max-lg:gap-8 max-md:grid-cols-1"
    >
      <Reveal className="max-md:text-center">
        <SecHeader
          changeColor
          title="Let’s Talk About Your Child."
          para="Tell us about your child. Our admissions team will guide you through class availability, boarding and fees."
          paraClassName="max-w-120 text-white!"
          className="mb-7 max-md:items-center"
        />
        <div className="space-y-4">
          {CONTACTS.map(({ label, text, href }) => (
            <div key={label}>
              <Text
                variant="R12_16"
                className="text-[10px]! uppercase tracking-[.14em]! text-white/75!"
              >
                {label}
              </Text>
              {href ? (
                <a
                  href={href}
                  className="font-serif text-[28px] leading-tight hover:text-gold max-md:text-[22px]"
                >
                  {text}
                </a>
              ) : (
                <Text variant="R16_24" color="white" className="font-serif">
                  {text}
                </Text>
              )}
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal className="bg-paper p-9.5 shadow-[0_28px_60px_rgba(0,0,0,.28)] max-md:px-4 max-md:py-6">
        <EnquiryForm />
      </Reveal>
    </Container>
  </section>
);

/* --------------------------------- footer --------------------------------- */

const Footer = () => (
  <footer id="footer" className="bg-dark-red text-[12.5px] text-paper">
    <Container
      variant="base"
      className="flex justify-between gap-3 py-4 lg:px-14! max-md:flex-col max-md:items-center max-md:pb-18"
    >
      <span>© Tulas International School</span>
      <nav aria-label="Footer links" className="flex gap-6 max-md:gap-4">
        <Link href="/cbse-documents/">Mandatory disclosure</Link>
        <a href="#faq">FAQs</a>
        <a href="#top">Back to top</a>
      </nav>
    </Container>
  </footer>
);

/* Hidden while a contact form or the footer is on screen */
const FloatingCta = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) =>
        isIntersecting ? visible.add(target) : visible.delete(target),
      );
      setHidden(visible.size > 0);
    });
    ["contact", "enquire", "footer"].forEach((id) =>
      observer.observe(document.getElementById(id)),
    );
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-label="Quick admissions actions"
      role="group"
      inert={hidden}
      className={`fixed bottom-3.5 right-2.5 z-40 text-xs uppercase tracking-wider transition-[translate,opacity] duration-300 max-md:inset-x-0 max-md:bottom-0 max-md:grid max-md:grid-cols-2 max-md:font-semibold ${hidden ? "translate-y-20 opacity-0" : ""}`}
    >
      <a
        href={WHATSAPP}
        className="grid place-items-center bg-teal text-ink md:py-3 md:pl-9 md:pr-6 md:[clip-path:polygon(12%_0,100%_0,100%_100%,12%_100%,0_50%)] max-md:h-13.5"
      >
        WhatsApp
      </a>
      <a
        href="#enquire"
        className="grid h-13.5 place-items-center bg-primary text-white md:hidden"
      >
        Enquire Now
      </a>
    </div>
  );
};
