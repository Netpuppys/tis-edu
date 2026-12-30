import { LinkButton } from "@/components/common/Button";
import Reveal from "@/components/common/animation/Reveal";
import { Text } from "@/components/common/Text";

import { ImageSlot } from "./ImageSlot";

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
