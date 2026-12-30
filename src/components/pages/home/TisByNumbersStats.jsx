"use client";

import React, { useState, useEffect, useRef } from "react";
function Stats() {
  const [isInViewport, setIsInViewport] = useState(false);
  const [counters, setCounters] = useState({
    collegeAcceptance: 0,
    yearsOfEducation: 0,
    stemProgram: 0,
    extracurricularActivities: 0,
  });

  const countersRef = useRef(null);

  const handleIntersection = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setIsInViewport(true);
      } else {
        setIsInViewport(false);
      }
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1, // Trigger when at least 10% of the component is visible
    });
    observer.observe(countersRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isInViewport) {
      const animateCounters = () => {
        const interval = 2000 / 100; // 100 steps for 2 seconds
        let counter = 0;
        const timer = setInterval(() => {
          if (counter <= 100) {
            setCounters({
              collegeAcceptance: Math.floor(counter),
              yearsOfEducation: Math.floor((counter * 20) / 100),
              stemProgram: Math.floor((counter * 60) / 100),
              extracurricularActivities: Math.floor((counter * 15) / 100),
            });
            counter++;
          } else {
            clearInterval(timer);
          }
        }, interval);
      };
      animateCounters();
    }
  }, [isInViewport]);

  return (
    <div ref={countersRef} className="relative mx-auto mb-16 flex h-[230px] w-[70%] rounded-[15px] bg-[#b90124] [filter:drop-shadow(10px_14px_28.7px_rgba(0,0,0,0.25))] max-[769px]:mb-0 max-[769px]:h-[80px] max-[769px]:w-[90%]">
      <div className="mx-auto my-auto px-[1.2rem] py-0 max-[769px]:px-[0.4rem]">
        {isInViewport && (
          <h2 className="text-center font-['TT_Chocolates'] text-[50px] font-black text-white max-[769px]:font-[Miltonian] max-[769px]:text-[15px]">{counters.collegeAcceptance}%</h2>
        )}
        {!isInViewport && <h2 className="text-center font-['TT_Chocolates'] text-[50px] font-black text-white max-[769px]:font-[Miltonian] max-[769px]:text-[15px]">100%</h2>}
        <h2 className="text-center font-['TT_Chocolates'] text-[clamp(12px,1.2vw,27px)] text-white max-[769px]:mx-auto max-[769px]:text-[10px] max-[769px]:leading-[normal] max-[769px]:font-extralight">College Acceptance</h2>
      </div>
      <div className="mx-auto my-auto h-[150px] w-[2px] bg-white max-[769px]:h-[50px] max-[769px]:w-px"></div>
      <div className="mx-auto my-auto px-[1.2rem] py-0 max-[769px]:px-[0.4rem]">
        {isInViewport && (
          <h2 className="text-center font-['TT_Chocolates'] text-[50px] font-black text-white max-[769px]:font-[Miltonian] max-[769px]:text-[15px]">{counters.yearsOfEducation}</h2>
        )}
        {!isInViewport && <h2 className="text-center font-['TT_Chocolates'] text-[50px] font-black text-white max-[769px]:font-[Miltonian] max-[769px]:text-[15px]">20</h2>}
        <h2 className="text-center font-['TT_Chocolates'] text-[clamp(12px,1.2vw,27px)] text-white max-[769px]:mx-auto max-[769px]:text-[10px] max-[769px]:leading-[normal] max-[769px]:font-extralight">Years of Educational Excellence</h2>
      </div>
      <div className="mx-auto my-auto h-[150px] w-[2px] bg-white max-[769px]:h-[50px] max-[769px]:w-px"></div>
      <div className="mx-auto my-auto px-[1.2rem] py-0 max-[769px]:px-[0.4rem]">
        {isInViewport && <h2 className="text-center font-['TT_Chocolates'] text-[50px] font-black text-white max-[769px]:font-[Miltonian] max-[769px]:text-[15px]">{counters.stemProgram}%</h2>}
        {!isInViewport && <h2 className="text-center font-['TT_Chocolates'] text-[50px] font-black text-white max-[769px]:font-[Miltonian] max-[769px]:text-[15px]">60%</h2>}
        <h2 className="text-center font-['TT_Chocolates'] text-[clamp(12px,1.2vw,27px)] text-white max-[769px]:mx-auto max-[769px]:text-[10px] max-[769px]:leading-[normal] max-[769px]:font-extralight">STEM Program Participation</h2>
      </div>
      <div className="mx-auto my-auto h-[150px] w-[2px] bg-white max-[769px]:h-[50px] max-[769px]:w-px"></div>
      <div className="mx-auto my-auto px-[1.2rem] py-0 max-[769px]:px-[0.4rem]">
        {isInViewport && (
          <h2 className="text-center font-['TT_Chocolates'] text-[50px] font-black text-white max-[769px]:font-[Miltonian] max-[769px]:text-[15px]">{counters.extracurricularActivities}+</h2>
        )}
        {!isInViewport && <h2 className="text-center font-['TT_Chocolates'] text-[50px] font-black text-white max-[769px]:font-[Miltonian] max-[769px]:text-[15px]">15+</h2>}
        <h2 className="text-center font-['TT_Chocolates'] text-[clamp(12px,1.2vw,27px)] text-white max-[769px]:mx-auto max-[769px]:text-[10px] max-[769px]:leading-[normal] max-[769px]:font-extralight">Extracurricular Activities</h2>
      </div>
    </div>
  );
}

export default Stats;
