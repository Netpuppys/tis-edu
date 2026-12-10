"use client"

import React, { useState, useEffect, useMemo, useRef } from "react";
import AOS from "aos";
import HeroText from "@/components/pages/home/HeroText";
import Bubble from "@/components/pages/home/Bubble";
import Image from "@/components/common/Image";

const IMAGE_URL = "/common/activities/";

function useIsInViewport(ref) {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && ref.current) {
      const observer = new IntersectionObserver(([entry]) =>
        setIsIntersecting(entry.isIntersecting)
      );

      observer.observe(ref.current);

      return () => {
        observer.disconnect();
      };
    }
  }, [ref]);

  return isIntersecting;
}

function HeroBackup(props) {
  const bubbleRef = props.bubbleRef;
  const yellowCircleRef = useRef(null); // Add a ref for yellow-circle

  const paragraph1 =
    "Tulas International School was established in 2012 under the aegis of Rishabh Educational Trust to impart education through ";
  const circledText = "seamless opportunities.";
  const filledText = true;

  const makeDivRelative = useIsInViewport(bubbleRef);
  const isYellowCircleInView = useIsInViewport(yellowCircleRef); // Check if yellow-circle is in view

  const [position, setPosition] = useState({ x: 0, y: 0 });

  function mouseMove(event) {
    // No parallax below Tailwind's md breakpoint.
    if (window.matchMedia("(max-width: 767px)").matches) {
      setPosition((p) => (p.x || p.y ? { x: 0, y: 0 } : p));
      return;
    }
    const newX = Math.floor((event.clientX * 100) / window.innerWidth);
    const newY = Math.floor((event.clientY * 100) / window.innerHeight);
    setPosition({ x: newX, y: newY });
  }

  useEffect(() => {
    window.addEventListener("mousemove", mouseMove);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  const calculateMovement = (axis, direction, distance) => {
    return axis === "x" ? direction * distance : direction * distance;
  };

  const movementFactor = 35;

  const movementX =
    calculateMovement("x", 1, position.x / movementFactor);

  const movementY =
    calculateMovement("y", 1, position.y / movementFactor);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
    AOS.init();
  }, []);

  return (
    <div className="relative mb-0 box-border w-full overflow-hidden bg-[#b90124] upto-768:h-fit">
      <div
        className={
          makeDivRelative ? "absolute bottom-0 z-0 upto-768:z-1" : "fixed z-0 upto-768:z-1"
        }
      >
        <HeroText isFilledText={filledText} />
      </div>

      <div
        className={
          makeDivRelative ? "pointer-events-none absolute bottom-0 z-3" : "pointer-events-none fixed z-3"
        }
      >
        <HeroText isFilledText={!filledText} />
      </div>

      <div className="relative mb-0 box-border grid min-h-screen w-full grid-cols-[1fr_1fr] upto-768:z-2 upto-768:block upto-768:[pointer-events:all]">
        {/* synatax for adding more bubble on screen: <Bubble image={"image.src"} title={"title.text"} />*/}
        <div
          style={{
            transform: `translate(${movementX}rem, ${movementY}rem)`,
            transition: "transform 0.2s ease",
          }}
          className="relative aspect-square w-[40%] upto-768:mb-0 upto-768:w-1/2 mt-[5.25rem] ml-[7%] row-[1/1] upto-768:mt-20 upto-768:mr-auto upto-768:ml-4"
        >
          <Bubble image={IMAGE_URL + "image-2.webp"} title={"TIS"} />
        </div>
        <p></p>
        <div
          style={{
            transform: `translate(-${movementX}rem, -${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="relative aspect-square w-[40%] upto-768:mb-0 upto-768:w-1/2 mt-60 mr-[11%] ml-auto row-[1/3] upto-768:mt-8 upto-768:mr-4 upto-768:ml-auto"
        >
          <Bubble image={IMAGE_URL + "polo.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(-${movementX}rem, -${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="relative aspect-square w-[40%] upto-768:mb-0 upto-768:w-1/2 mt-28 ml-[25%] upto-768:mt-8 upto-768:mr-auto upto-768:ml-4"
        >
          <Bubble image={IMAGE_URL + "image-3.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(${movementX}rem, ${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="relative aspect-square w-[40%] upto-768:mb-0 upto-768:w-1/2 mt-40 mr-[20%] ml-auto upto-768:mt-8 upto-768:mr-4"
        >
          <Image src="/common/doodles/petal-3.svg" className="absolute top-[7.5rem] -right-12 upto-768:top-8 upto-768:-right-8 upto-768:w-[40%]" alt=" " />
          <Bubble image={IMAGE_URL + "karate.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(${movementX}rem, ${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="relative aspect-square w-[40%] upto-768:mb-0 upto-768:w-1/2 mt-44 ml-[15%] upto-768:mt-8 upto-768:mr-auto upto-768:ml-12"
        >
          <Image src="/common/doodles/petal-2.webp" className="absolute top-[7.5rem] -left-24 upto-768:top-12 upto-768:-left-12 upto-768:w-[30%]" alt=" " />
          <Bubble image={IMAGE_URL + "swimming.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(${movementX}rem, ${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="relative aspect-square w-[40%] upto-768:mb-0 upto-768:w-1/2 mt-24 mr-[10%] ml-auto upto-768:mt-8 upto-768:mr-4"
        >
          <Bubble image={IMAGE_URL + "image-1.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(${movementX}rem, -${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="relative aspect-square w-[40%] upto-768:mb-0 upto-768:w-1/2 mt-48 ml-[15%] upto-768:mt-8 upto-768:mr-auto upto-768:ml-8"
        >
          <Image src="/common/doodles/petal1.svg" className="absolute top-40 -left-28 upto-768:top-8 upto-768:-left-12 upto-768:w-1/2" alt=" " />
          <Bubble image={IMAGE_URL + "pot.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(-${movementX}rem, ${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="relative aspect-square w-[40%] upto-768:mb-0 upto-768:w-1/2 mt-60 mr-[10%] ml-auto upto-768:mt-8 upto-768:mr-4"
        >
          <Bubble image={IMAGE_URL + "dance.webp"} title={"TIS"} />
        </div>
        <div className="col-[1/3] mt-20 flex h-fit w-full items-center justify-center p-12 upto-768:mt-0 upto-768:p-0 upto-768:pb-12">
          <div className="w-[50rem] upto-768:col-[1/3] upto-768:mx-auto upto-768:mt-8 upto-768:h-fit upto-768:w-full">
            <h2 className="ml-auto box-border h-fit w-full pb-0 text-center font-['PF_din_Display'] text-[1.2rem] leading-[2.5625rem] font-extralight not-italic tracking-[0.05063rem] text-white upto-768:m-auto upto-768:w-[90%] upto-768:font-['Exo',sans-serif] upto-768:text-[0.875rem] upto-768:leading-[1.1375rem]">
              {paragraph1}
              <span
                className="relative h-fit overflow-hidden whitespace-nowrap"
              >
                {circledText}
                <svg
                  ref={yellowCircleRef} // Attach the ref to the SVG element
                  xmlns="http://www.w3.org/2000/svg"
                  width="221.76199340820312"
                  height="103.11299896240234"
                  viewBox="0 0 221.762 103.113"
                  className={`absolute top-[-2.5rem] left-0 [transform:scale(1.1)] [stroke-dasharray:718.8487548828125px] [transition:stroke-dashoffset_1s_cubic-bezier(0.47,0,0.745,0.715)_0s] upto-768:top-[-2.1rem] upto-768:w-full ${
                    isYellowCircleInView ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:718.8487548828125px]"
                  }`}
                >
                  <path
                    d="M1084.543,1367.481c-68.569-.781-129.469,16.536-137.725,32.77s20.556,39.816,114.145,20.079,125.269-44.985,61.308-57.333S982.6,1386.484,982.6,1386.484"
                    transform="translate(-708.663 -1489.785) rotate(9)"
                    fill="none"
                    stroke="#c09d59"
                    stroke-linecap="round"
                    stroke-width="3"
                  ></path>
                </svg>
              </span>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroBackup;
