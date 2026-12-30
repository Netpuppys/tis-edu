"use client";

import { Autoplay, Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/effect-fade";
import React, { useId, useState } from "react";

// Until Swiper's JS runs (the server HTML, i.e. the first paint), swiper.css
// makes every slide 100% wide — a 4-per-row slider shows one giant card that
// then snaps down to size. This mirrors slidesPerView / spaceBetween /
// breakpoints in CSS for that moment only; once Swiper adds
// `swiper-initialized` it takes over with its own inline sizes.
const getPreInitCss = (scope, props) => {
  const {
    slidesPerView = 1,
    spaceBetween = 0,
    breakpoints,
    centeredSlides,
    effect,
    grid,
    direction,
  } = props;
  if (
    centeredSlides ||
    (effect && effect !== "slide") ||
    grid?.rows > 1 ||
    direction === "vertical"
  ) {
    return "";
  }

  const sel = `.${scope} > .swiper:not(.swiper-initialized) > .swiper-wrapper`;
  const rule = (perView, gap) => {
    const n = Number(perView);
    if (!(n > 0)) return ""; // "auto": leave swiper.css defaults
    const g = Number(gap) || 0;
    return `${sel}{gap:${g}px}${sel} > .swiper-slide{width:calc((100% - ${(n - 1) * g}px) / ${n})}`;
  };

  // Swiper's breakpoints are min-width window widths; values a breakpoint
  // leaves out fall back to the base props.
  const bps = Object.entries(breakpoints || {})
    .filter(([w]) => /^\d+$/.test(w))
    .sort(([a], [b]) => a - b)
    .map(([w, bp]) => {
      const css = rule(
        bp.slidesPerView ?? slidesPerView,
        bp.spaceBetween ?? spaceBetween,
      );
      return css && `@media (min-width:${w}px){${css}}`;
    });

  if (Number(slidesPerView) === 1 && !bps.some(Boolean)) return "";
  return rule(slidesPerView, spaceBetween) + bps.join("");
};

const Slider = ({
  children,
  className = "",
  slideClassName = "",
  changeDirection = false,
  changeArrow = false,
  changeArrowDirection = false,
  allowOverflowY = false,
  enableAutoplay = false,
  hideArrowsOnMobile = false,
  arrowsBelow = false,
  prevIcon = null,
  nextIcon = null,
  navigation,
  modules,
  ...props
}) => {
  const id = useId();
  const containerClass = `slider-${id.replace(/:/g, "")}`;
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);
  const useCustomIcons = Boolean(prevIcon || nextIcon);

  const slides = React.Children.map(children, (child) => (
    <SwiperSlide className={`w-full h-full ${slideClassName}`}>
      {child}
    </SwiperSlide>
  ));

  return (
    <div className={`${containerClass} relative w-full h-full`}>
      <style>
        {`
          /* Button styles */
          .${containerClass} .swiper-button-prev,
          .${containerClass} .swiper-button-next {
            color: ${changeArrow ? "black" : "white"} !important;
            background: ${changeArrow ? "white" : ""} !important;
            border: ${changeArrow ? "1px solid black" : ""} !important;
            border-radius: ${changeArrow ? "100%" : ""} !important;
            padding: ${changeArrow ? "10px" : ""} !important;
          }

          .swiper-wrapper{
          place-items:center;
          }

          ${getPreInitCss(containerClass, {
            ...props,
            direction: changeDirection ? "vertical" : "horizontal",
          })}

          /* Pseudo‑element color – fixes the arrow color */
          .${containerClass} .swiper-button-prev::after,
          .${containerClass} .swiper-button-next::after {
            color: ${changeArrow ? "black" : "white"} !important;
          }

          .${containerClass} .swiper-horizontal .swiper-button-next {
            right: ${changeArrowDirection ? "3%" : ""} !important;
          }
          .${containerClass} .swiper-horizontal .swiper-button-prev {
            left: ${changeArrowDirection ? "3%" : ""} !important;
          }

          ${
            allowOverflowY
              ? `
          .${containerClass} .swiper {
            overflow-x: hidden !important;
            overflow-y: visible !important;
          }
          `
              : ""
          }

          ${
            hideArrowsOnMobile
              ? `
          @media (max-width: 767px) {
            .${containerClass} .swiper-button-prev,
            .${containerClass} .swiper-button-next {
              display: none !important;
            }
          }
          `
              : ""
          }

          ${
            arrowsBelow
              ? `
          .${containerClass} .swiper {
            padding-bottom: 72px !important;
          }
          .${containerClass} .swiper-button-prev,
          .${containerClass} .swiper-button-next {
            top: auto !important;
            bottom: 0 !important;
            margin-top: 0 !important;
            width: 52px !important;
            height: 52px !important;
            border-radius: 9999px !important;
            background: var(--color-primary) !important;
            border: none !important;
            box-shadow: 0 8px 20px rgba(185, 1, 36, 0.35) !important;
            color: white !important;
            transition: transform 0.25s ease, box-shadow 0.25s ease,
              background-color 0.25s ease !important;
          }
          .${containerClass} .swiper-button-prev::after,
          .${containerClass} .swiper-button-next::after {
            font-size: 14px !important;
            font-weight: 900 !important;
            color: inherit !important;
          }
          .${containerClass} .swiper-button-prev:hover,
          .${containerClass} .swiper-button-next:hover {
            background: var(--color-orange-deep) !important;
            box-shadow: 0 12px 28px rgba(185, 1, 36, 0.45) !important;
          }
          .${containerClass} .swiper-button-disabled {
            background: #e5e7eb !important;
            color: #9ca3af !important;
            box-shadow: none !important;
            opacity: 1 !important;
          }
          .${containerClass} .swiper-button-prev {
            left: 50% !important;
            right: auto !important;
            transform: translateX(-60px) !important;
          }
          .${containerClass} .swiper-button-next {
            left: 50% !important;
            right: auto !important;
            transform: translateX(8px) !important;
          }
          .${containerClass} .swiper-button-prev:hover {
            transform: translateX(-60px) translateY(-2px) !important;
          }
          .${containerClass} .swiper-button-next:hover {
            transform: translateX(8px) translateY(-2px) !important;
          }
          `
              : ""
          }

          ${
            useCustomIcons
              ? `
          .${containerClass} .swiper-button-prev::after,
          .${containerClass} .swiper-button-next::after {
            content: "" !important;
            display: none !important;
          }
          .${containerClass} .swiper-button-prev svg,
          .${containerClass} .swiper-button-next svg {
            width: 16px !important;
            height: 16px !important;
            object-fit: contain !important;
          }
          `
              : ""
          }
        `}
      </style>

      <Swiper
        className={`w-full h-full ${className}`}
        direction={changeDirection ? "vertical" : "horizontal"}
        modules={modules ?? [Navigation, Pagination, ...(enableAutoplay ? [Autoplay] : [])]}
        navigation={useCustomIcons ? { prevEl, nextEl } : navigation}
        {...props}
      >
        {slides}
      </Swiper>

      {useCustomIcons && (
        <>
          <div ref={setPrevEl} className="swiper-button-prev" role="button" aria-label="Previous slide">
            {prevIcon}
          </div>
          <div ref={setNextEl} className="swiper-button-next" role="button" aria-label="Next slide">
            {nextIcon}
          </div>
        </>
      )}
    </div>
  );
};

export default Slider;