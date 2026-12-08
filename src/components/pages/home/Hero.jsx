"use client"

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useMobile } from "@/context/MobileContext";
import AOS from "aos";
import HeroText from "@/components/pages/home/HeroText";
import Bubble from "@/components/pages/home/Bubble";
import Image from "@/components/common/Image";
import "@/styles/home/hero.css";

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
  const { isMobile } = useMobile();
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
    !isMobile && calculateMovement("x", 1, position.x / movementFactor);

  const movementY =
    !isMobile && calculateMovement("y", 1, position.y / movementFactor);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
    AOS.init();
  }, []);

  return (
    <div className="hero-container-main">
      <div
        className={
          makeDivRelative ? "relative-text-div" : "base-text-div fade-out"
        }
      >
        <HeroText isFilledText={filledText} />
      </div>

      <div
        className={
          makeDivRelative ? "top-relative-text-div" : "top-text-div fade-out"
        }
      >
        <HeroText isFilledText={!filledText} />
      </div>

      <div className="main-site">
        {/* synatax for adding more bubble on screen: <Bubble image={"image.src"} title={"title.text"} />*/}
        <div
          style={{
            transform: `translate(${movementX}rem, ${movementY}rem)`,
            transition: "transform 0.2s ease",
          }}
          className="bubble shooting"
        >
          <Bubble image={IMAGE_URL + "image-2.webp"} title={"TIS"} />
        </div>
        <p></p>
        <div
          style={{
            transform: `translate(-${movementX}rem, -${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="bubble polo"
        >
          <Bubble image={IMAGE_URL + "polo.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(-${movementX}rem, -${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="bubble fitness"
        >
          <Bubble image={IMAGE_URL + "image-3.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(${movementX}rem, ${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="bubble karate"
        >
          <Image src="/common/doodles/petal-3.svg" className="petal" alt=" " />
          <Bubble image={IMAGE_URL + "karate.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(${movementX}rem, ${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="bubble swimming"
        >
          <Image src="/common/doodles/petal-2.webp" className="petal" alt=" " />
          <Bubble image={IMAGE_URL + "swimming.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(${movementX}rem, ${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="bubble yoga"
        >
          <Bubble image={IMAGE_URL + "image-1.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(${movementX}rem, -${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="bubble archery"
        >
          <Image src="/common/doodles/petal1.svg" className="petal" alt=" " />
          <Bubble image={IMAGE_URL + "pot.webp"} title={"TIS"} />
        </div>
        <div
          style={{
            transform: `translate(-${movementX}rem, ${movementY}rem)`,
            transition: "transform 0.2s",
          }}
          className="bubble dance"
        >
          <Bubble image={IMAGE_URL + "dance.webp"} title={"TIS"} />
        </div>
        <div className="text-div-container">
          <div className="text-div">
            <h2 className="text">
              {paragraph1}
              <span
                className={`circled-text ${
                  isYellowCircleInView ? "active" : ""
                }`}
              >
                {circledText}
                <svg
                  ref={yellowCircleRef} // Attach the ref to the SVG element
                  xmlns="http://www.w3.org/2000/svg"
                  width="221.76199340820312"
                  height="103.11299896240234"
                  viewBox="0 0 221.762 103.113"
                  className={`yellow-circle ${
                    isYellowCircleInView ? "active" : ""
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
