"use client";

import { useEffect, useRef, useState } from "react";

import { LinkButton } from "@/components/common/Button";
import Reveal from "@/components/common/animation/Reveal";
import Image from "@/components/common/Image";
import { Text } from "@/components/common/Text";

/* ----------------------------- section headers ---------------------------- */

const PILL = "text-xs font-bold uppercase tracking-wider";

/* Pattern 1: short line or label pill, title with an italic highlight, paragraph */
export const SecHeader = ({
  label,
  title,
  highlight,
  para,
  useCenter = false,
  useFlex = false,
  useLine = true, // short line above the title
  removeBr = false,
  changeColor = false, // light text for red or dark backgrounds
  titleColor = changeColor ? "white" : "dark-red",
  headingAs = "h2",
  variant = "R56_64",
  weight = "regular",
  paraVariant = "R16_24",
  className = "",
  titleClassName = "uppercase",
  highlightClassName = changeColor ? "text-gold" : "text-primary",
  paraClassName = changeColor ? "text-white!" : "text-ink!",
  ...props
}) => {
  const isRow = useFlex && !useCenter;
  const layout = useCenter
    ? "flex-col items-center gap-3 text-center"
    : useFlex
      ? "flex-col gap-6 md:flex-row md:items-center md:justify-between"
      : "flex-col items-start gap-3";

  return (
    <header {...props} className={`flex min-w-0 ${layout} ${className}`}>
      <div className={`w-full min-w-0 ${isRow ? "md:flex-1" : ""}`}>
        {useLine && (
          <span
            aria-hidden="true"
            className={`mb-3 block h-0.75 w-13.5 ${useCenter ? "mx-auto" : "max-md:mx-auto"} ${changeColor ? "bg-gold" : "bg-primary"}`}
          />
        )}
        {label && (
          <span
            className={`mb-3 inline-block rounded-full px-4 py-1 ${PILL} ${
              changeColor
                ? "bg-white text-primary"
                : "bg-linear-135 from-dark-red to-primary text-white"
            }`}
          >
            {label}
          </span>
        )}
        <Text
          as={headingAs}
          variant={variant}
          weight={weight}
          color={titleColor}
          className={`text-balance ${titleClassName}`}
        >
          {title}
          {highlight && (
            <>
              {removeBr ? " " : <br />}
              <em className={highlightClassName}>{highlight}</em>
            </>
          )}
        </Text>
      </div>
      {para && (
        <Text
          as="div"
          variant={paraVariant}
          className={`w-full min-w-0 ${useCenter ? "max-w-3xl" : ""} ${isRow ? "md:flex-[0_1_45%]" : ""} ${paraClassName}`}
        >
          {para}
        </Text>
      )}
    </header>
  );
};

/* Pattern 2: two-part label pill, gradient highlight, underline, paragraph */
export const SecHeader2 = ({
  label = "",
  splitLabel = false, // splits `label` at its first space
  labelFirst,
  labelRest,
  title,
  highlight,
  afterTitle,
  para,
  useCenter = false,
  useCenterMob = false,
  removeBr = false,
  changeColor = false, // light text for red or dark backgrounds
  gradientFrom = changeColor ? "from-gold" : "from-primary",
  gradientTo = changeColor ? "to-cream" : "to-dark-red",
  headingAs = "h2",
  variant = "R56_64",
  weight = "regular",
  paraVariant = "R20_28",
  className = "",
  titleClassName = "",
  paraClassName = changeColor ? "text-white!" : "text-muted!",
  ...props
}) => {
  const space = splitLabel ? label.indexOf(" ") : -1;
  const first = labelFirst ?? (space < 0 ? label : label.slice(0, space));
  const rest = labelRest ?? (space < 0 ? "" : label.slice(space + 1));
  const gradient = `bg-linear-to-r ${gradientFrom} ${gradientTo}`;
  const layout = useCenter
    ? "items-center text-center"
    : useCenterMob
      ? "items-center text-center md:items-start md:text-left"
      : "items-start text-left";

  return (
    <header
      {...props}
      className={`flex min-w-0 flex-col gap-3 ${layout} ${className}`}
    >
      {(first || rest) && (
        <div
          className={`inline-flex overflow-hidden rounded-full border-2 border-white shadow-md ${PILL}`}
        >
          {first && (
            <span className="bg-dark-red px-2.5 py-1 text-white md:px-4 md:py-1.5">
              {first}
            </span>
          )}
          {rest && (
            <span
              className={`px-2.5 py-1 md:px-4 md:py-1.5 ${gradient} ${changeColor ? "text-ink" : "text-white"}`}
            >
              {rest}
            </span>
          )}
        </div>
      )}
      <Text
        as={headingAs}
        variant={variant}
        weight={weight}
        color={changeColor ? "white" : "black1"}
        className={`w-full ${titleClassName}`}
      >
        {title}
        {highlight && (
          <>
            {removeBr ? " " : <br />}
            <em className={`bg-clip-text pr-1 text-transparent ${gradient}`}>
              {highlight}
            </em>
          </>
        )}
        {afterTitle}
      </Text>
      <span
        aria-hidden="true"
        className={`hidden h-1.5 w-20 rounded-full md:block ${gradient}`}
      />
      {para && (
        <Text
          as="div"
          variant={paraVariant}
          className={`w-full min-w-0 max-w-4xl max-md:text-base! ${paraClassName}`}
        >
          {para}
        </Text>
      )}
    </header>
  );
};

/* -------------------------------- carousel -------------------------------- */

const ARROW =
  "grid size-11.5 cursor-pointer place-items-center rounded-full border border-primary bg-paper text-2xl text-primary transition-opacity disabled:cursor-default disabled:opacity-40";

/* Sideways-scrolling row with arrows and an "1–4 of 14" counter.
   The controls hide themselves when every card already fits. */
export const Carousel = ({
  label,
  children,
  changeColor = false, // light counter for red or dark backgrounds
  className = "",
}) => {
  const rail = useRef(null);
  const [view, setView] = useState({ text: "", start: true, fits: false });

  useEffect(() => {
    const el = rail.current;
    const update = () => {
      const box = el.getBoundingClientRect();
      const cards = [...el.children];
      const shown = cards.flatMap((card, i) => {
        const { left, right, width } = card.getBoundingClientRect();
        const visible = Math.min(box.right, right) - Math.max(box.left, left);
        return visible >= width / 2 ? [i + 1] : [];
      });
      const first = shown[0] ?? 1;
      const last = shown.at(-1) ?? 1;
      const max = el.scrollWidth - el.clientWidth;
      setView({
        text: `${first === last ? first : `${first}–${last}`} of ${cards.length}`,
        start: el.scrollLeft <= 4,
        end: el.scrollLeft >= max - 4,
        fits: max <= 4,
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction) => {
    const [a, b] = rail.current.children;
    rail.current.scrollBy({ left: direction * (b.offsetLeft - a.offsetLeft) });
  };

  return (
    <div role="group" aria-label={label}>
      <div
        ref={rail}
        tabIndex={0}
        className={`-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-7 overflow-x-auto scroll-smooth px-4 pb-9 pt-5 [scrollbar-width:none] motion-reduce:scroll-auto lg:-mx-14 lg:scroll-px-14 lg:px-14 max-md:gap-3 max-md:pb-6 ${className}`}
      >
        {children}
      </div>
      {!view.fits && (
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous"
            disabled={view.start}
            onClick={() => move(-1)}
            className={ARROW}
          >
            ←
          </button>
          <span
            className={`min-w-20 text-center text-[13px] font-semibold ${changeColor ? "text-white" : "text-dark-red"}`}
          >
            {view.text}
          </span>
          <button
            type="button"
            aria-label="Next"
            disabled={view.end}
            onClick={() => move(1)}
            className={ARROW}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------------------------- cards --------------------------------- */

const TILT = "odd:rotate-[-1.2deg] even:rotate-[1.2deg]";

/* Portrait photo card. The details slide up on hover, focus or tap,
   and on phones as soon as the card is in view. */
const Polaroid = ({
  image,
  alt,
  position,
  filter,
  details,
  link,
  children,
}) => {
  const card = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const phone = window.matchMedia("(width < 48rem)");
    const observer = new IntersectionObserver(
      ([entry]) => phone.matches && setOpen(entry.isIntersecting),
      { threshold: 0.7 },
    );
    observer.observe(card.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Reveal
      as="article"
      ref={card}
      className={`w-80 shrink-0 snap-start bg-paper p-2.5 pb-5 text-center shadow-shadow1 max-md:w-[74vw] ${TILT}`}
    >
      <div
        role="group"
        tabIndex={0}
        aria-label={alt}
        data-open={open || undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
        className="group relative aspect-4/5 cursor-pointer overflow-hidden bg-cream"
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="320px"
          style={{ objectPosition: position, filter }}
          className="object-cover"
        />
        <div className="invisible absolute inset-x-0 bottom-0 flex translate-y-2 flex-col items-center gap-4 bg-linear-to-t from-dark-red via-dark-red/80 to-transparent px-4.5 pb-6 pt-20 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus:visible group-focus:translate-y-0 group-focus:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-data-open:visible group-data-open:translate-y-0 group-data-open:opacity-100 max-md:gap-2.5 max-md:pb-3">
          <Text variant="R16_24" color="white">
            {details}
          </Text>
          {link}
        </div>
      </div>
      <div className="flex min-h-21 flex-col items-center justify-center gap-1 pt-4">
        {children}
      </div>
    </Reveal>
  );
};

/* One card in the "14 Things You'll Find" section */
export const ThingFeature = ({ data, index }) => {
  const { image, alt, title, stat, label, details, cta, href, ...photo } = data;
  return (
    <Polaroid
      image={`/home-new/features/${image}.webp`}
      alt={alt}
      details={details}
      link={
        <LinkButton variant="red" href={href} className="text-[10px]!">
          {cta}
        </LinkButton>
      }
      {...photo}
    >
      <Text
        as="h3"
        variant="B24_28"
        weight="regular"
        color="primary"
        className="uppercase max-md:text-xl!"
      >
        <em className="mr-1 text-[.65em] opacity-70">
          {String(index + 1).padStart(2, "0")}.
        </em>{" "}
        {title}
      </Text>
      <Text variant="M16_24">
        <strong>{stat}</strong> {label}
      </Text>
    </Polaroid>
  );
};

/* One card in the "A Day at TIS" section */
export const DayCard = ({ time, title, ...photo }) => (
  <Polaroid {...photo}>
    <Text
      as="time"
      variant="R20_28"
      className="font-serif text-[#956d3b]! max-md:text-base!"
    >
      {time}
    </Text>
    <Text
      as="h3"
      variant="B24_28"
      weight="regular"
      color="primary"
      className="uppercase max-md:text-xl!"
    >
      {title}
    </Text>
  </Polaroid>
);

/* Landscape photo card for awards, events and guests */
export const PhotoCard = ({
  image,
  alt,
  position,
  contain = false,
  tag,
  title,
  copy,
  cta,
  href,
  tilt = true,
  className = "w-115",
}) => (
  <Reveal
    as="article"
    className={`flex shrink-0 snap-start flex-col border border-primary/12 bg-paper p-3 pb-4.5 shadow-shadow1 max-md:p-2 max-md:pb-3 ${tilt ? TILT : ""} ${className}`}
  >
    <div className="relative aspect-14/9 overflow-hidden bg-cream max-md:aspect-4/3">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 767px) 50vw, 460px"
        style={{ objectPosition: position }}
        className={contain ? "object-contain" : "object-cover"}
      />
      {tag && (
        <span className="absolute right-3 top-3 bg-paper/95 px-2.5 py-1.5 text-[10px] uppercase leading-none tracking-widest text-primary max-md:hidden">
          {tag}
        </span>
      )}
    </div>
    <Text
      as="h3"
      variant="B24_28"
      weight="regular"
      color="primary"
      className="mt-3 max-md:text-[15px]! max-md:leading-tight!"
    >
      {title}
    </Text>
    {copy && (
      <Text
        variant="R14_20"
        color="ink"
        className="mt-1 max-md:text-[13px]! max-md:leading-normal!"
      >
        {copy}
      </Text>
    )}
    {cta && (
      <div className="mt-auto pt-4 max-md:hidden">
        <LinkButton variant="red" href={href}>
          {cta}
        </LinkButton>
      </div>
    )}
  </Reveal>
);
