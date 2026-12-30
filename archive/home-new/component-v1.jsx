"use client";

import { useSyncExternalStore } from "react";

import { Button, LinkButton } from "@/components/common/Button";
import Reveal from "@/components/common/animation/Reveal";
import Image from "@/components/common/Image";
import { Text } from "@/components/common/Text";

/* ----------------------------- section headers ---------------------------- */

const PILL = "text-xs font-bold uppercase tracking-wider";

/* Pattern 1: solid label pill, title with an italic highlight, paragraph */
export const SecHeader = ({
  label,
  title,
  highlight,
  para,
  useCenter = false,
  useFlex = false,
  removeBr = false,
  changeColor = false, // light text for red or dark backgrounds
  titleColor,
  headingAs = "h2",
  variant = "R56_64",
  weight = "regular",
  paraVariant = "R20_28",
  className = "",
  titleClassName = "",
  highlightClassName = changeColor ? "text-cream" : "",
  paraClassName = changeColor ? "text-white!" : "text-muted!",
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
          color={titleColor || (changeColor ? "white" : "primary")}
          className={titleClassName}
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
          className={`w-full min-w-0 max-md:text-base! ${useCenter ? "max-w-4xl" : ""} ${isRow ? "md:flex-[0_1_45%]" : ""} ${paraClassName}`}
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

/* ------------------------------- image slot ------------------------------- */

/* Picture slot: shows an image, lets an editor replace or remove it (kept in this browser) */
const SLOT_EVENT = "tis-img";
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
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width * ratio;
  canvas.height = bitmap.height * ratio;
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  saveSlot(id, canvas.toDataURL("image/jpeg", 0.82));
};

export const ImageSlot = ({ id, src = "", tag, fallback, className = "" }) => {
  const stored = useSyncExternalStore(
    subscribeSlots,
    () => localStorage.getItem(`tis-img:${id}`),
    () => null,
  );
  const value = stored ?? src;
  return (
    <div
      className={`group/slot relative overflow-hidden bg-cream ${className}`}
    >
      {value ? (
        <Image
          src={value}
          alt=""
          fill
          sizes="(max-width: 767px) 60vw, 40vw"
          className="object-cover"
        />
      ) : (
        <>
          {fallback && (
            <span
              aria-hidden="true"
              style={{ backgroundImage: `url("${fallback}")` }}
              className="absolute inset-0 hidden bg-cover bg-center max-md:block"
            />
          )}
          <span
            className={`absolute inset-0 grid place-items-center text-[11px] uppercase tracking-widest text-muted ${fallback ? "max-md:hidden" : ""}`}
          >
            Add image
          </span>
        </>
      )}
      {tag && (
        <span className="absolute bottom-2 left-2 bg-paper px-2 py-1 text-[10px] font-semibold uppercase tracking-[.08em] text-primary">
          {tag}
        </span>
      )}
      <input
        type="file"
        accept="image/*"
        aria-label="Add image"
        onChange={(event) => uploadSlot(id, event.target.files[0])}
        className={`absolute inset-0 cursor-pointer opacity-0 ${fallback ? "max-md:hidden" : ""}`}
      />
      {value && (
        <Button
          type="button"
          aria-label="Remove image"
          onClick={() => saveSlot(id, "")}
          className="absolute! right-2 top-2 size-7 rounded-full bg-black/60 text-white opacity-0 group-hover/slot:opacity-100 focus-visible:opacity-100"
        >
          ×
        </Button>
      )}
    </div>
  );
};

/* ------------------------------ thing feature ----------------------------- */

/* One card in the "14 Things You'll Find" section */
export const ThingFeature = ({ data, index }) => {
  const [stat, label, , image, title, lead, copy, cta, href] = data;
  const n = index + 1;
  const flip = n % 2 === 0;
  const [width, aspect] =
    n === 5
      ? ["md:max-w-290", "md:aspect-16/10"]
      : [
          ["md:max-w-295", "md:aspect-16/10"],
          ["md:max-w-275", "md:aspect-5/4"],
          ["md:max-w-265", "md:aspect-4/5"],
        ][n % 3];
  const cols =
    n === 5
      ? "md:grid-cols-[1.12fr_.88fr]"
      : flip
        ? "md:grid-cols-[.88fr_1.02fr]"
        : "md:grid-cols-[1.02fr_.88fr]";
  const side =
    n % 4 === 0
      ? "md:ml-auto md:mr-[2%]"
      : n % 5 === 0
        ? "md:ml-[2%]"
        : "md:mx-auto";
  const offset = [
    "max-md:translate-y-3.25!",
    "max-md:translate-y-1.25!",
    "max-md:translate-y-4.75!",
    "max-md:translate-y-0!",
  ][n % 4];
  const statVariant =
    stat.length <= 4 ? "R28_34" : stat.length <= 8 ? "R20_28" : "R12_16";

  return (
    <Reveal
      as="article"
      data-feature
      className={`${width} ${cols} ${side} ${offset} mb-20.5 grid items-center gap-14.5 max-md:mb-0 max-md:w-56.5 max-md:shrink-0 max-md:grid-cols-1 max-md:content-start max-md:gap-3 max-md:text-center max-md:opacity-100!`}
    >
      <div className={`relative ${flip ? "md:order-2" : ""}`}>
        <ImageSlot
          id={`find-${String(n).padStart(2, "0")}`}
          src={image}
          className={`${aspect} max-md:h-40 ${flip ? "rotate-[.6deg] max-md:rotate-[1.6deg]" : "rotate-[-0.6deg] max-md:rotate-[-1.8deg]"} shadow-shadow1`}
        />
        <div
          className={`pointer-events-none absolute right-3 top-0 flex h-40 w-30.5 flex-col items-center justify-center gap-1.5 px-2 pb-5 text-center [clip-path:polygon(0_0,100%_0,100%_100%,50%_86%,0_100%)] max-md:right-1.25 max-md:h-30 max-md:w-21.5 ${
            flip ? "bg-primary text-[#fff3d7]" : "bg-[#fff3d7] text-[#25211d]"
          }`}
        >
          <Text
            as="strong"
            variant={statVariant}
            className="font-serif uppercase text-inherit!"
          >
            {stat}
          </Text>
          {label && (
            <span className="text-[12px] max-md:text-[10px] leading-tight">
              {label}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-col items-center text-center">
        <Text as="h3" variant="R44_52" className="uppercase tracking-[.045em]! text-primary!">
          <span className="mr-2 text-[.55em]">
            {String(n).padStart(2, "0")}.
          </span>
          {title}
        </Text>
        <Text
          variant="R16_24"
          className="mt-3 whitespace-nowrap italic text-primary! max-md:whitespace-normal"
        >
          {lead}
        </Text>
        <Text variant="R16_24" className="mt-3 text-inherit! max-md:text-sm!">
          {copy}
        </Text>
        <LinkButton
          variant="red"
          href={href}
          aria-label={title}
          className="mt-6 max-md:mt-3"
        >
          {cta} ↗
        </LinkButton>
      </div>
    </Reveal>
  );
};
