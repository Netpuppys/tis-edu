"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "@/components/common/Image";
export default function Ranking() {
  const [isInViewport, setIsInViewport] = useState(false);
  const [counters, setCounters] = useState({
    Dehradun: 1,
    Uttrakhand: 2,
    India: 4,
  });

  const countersRef = useRef(null);
  const mobileCountersRef = useRef(null);
  const rankData = [
    {
      id: 1,
      rankKey: "Dehradun",
      defaultRank: "#1",
      location: "Dehradun",
      description:
        "Co-Educational Boarding School in Dehradun by Education Today",
    },
    {
      id: 2,
      rankKey: "Uttrakhand",
      defaultRank: "#2",
      location: "Uttrakhand",
      description:
        "Co-Educational Boarding School in North India by Education Today",
    },
    {
      id: 3,
      rankKey: "Dehradun",
      defaultRank: "#1",
      location: "North India",
      description: "Co-Educational Boarding School in North India by Outlook",
    },
    {
      id: 4,
      rankKey: "India",
      defaultRank: "#4",
      location: "India",
      description: "Co-Educational Boarding School in India by Education Today",
    },
  ];

  const handleIntersection = (entries) => {
    entries.forEach((entry) => {
      // Only one of the two layouts is displayed; the hidden one has no size.
      if (!entry.boundingClientRect.width) return;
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
    observer.observe(mobileCountersRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isInViewport) {
      const animateCounters = () => {
        const interval = 1000 / 9; // 100 steps for 5 seconds
        let counter = 0;
        const timer = setInterval(() => {
          if (counter <= 9) {
            setCounters({
              Dehradun: Math.floor((counter * 1) / 9),
              Uttrakhand: Math.floor((counter * 2) / 9),
              India: Math.floor((counter * 4) / 9),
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
    <div id="8">
      <div className="max-md:hidden bg-[#f8f5f0] px-[2%] py-8">
        <div
          ref={countersRef}
          className="flex justify-center items-center gap-10"
        >
          <div className="flex justify-center items-center gap-6 w-[25%]">
            <Image className="w-[80%]" src="/common/icons/ranking.webp" alt="" />
            <Image className="w-[20%]" src="/common/icons/see-all-activities.webp" alt="" />
          </div>

          {rankData.map((rank) => (
            <div
              className="rounded-md bg-[#b90124] flex flex-col items-center justify-center aspect-square w-[15%] p-2"
              key={rank.id}
            >
              {isInViewport ? (
                <div
                  className="text-white text-center font-[Miltonian]"
                  style={{
                    fontSize: "clamp(30px, 3.2vw, 60px)",
                  }}
                >
                  #{counters[rank.rankKey]}
                </div>
              ) : (
                <div
                  className="text-white text-center font-[Miltonian]"
                  style={{
                    fontSize: "clamp(30px, 3.2vw, 60px)",
                  }}
                >
                  {rank.defaultRank}
                </div>
              )}

              <h2
                className="text-white text-center font-bold font-[Mirador800]"
                style={{
            
                  fontSize: "clamp(15px, 1.7vw, 35px)",
                }}
              >
                In {rank.location}
              </h2>
              <div
                className="text-white text-center"
                style={{
                  fontSize: "clamp(12px, 1.2vw, 20px)",
                  fontFamily: "TT Chocolates",
                }}
              >
                {rank.description}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="md:hidden bg-[#f8f5f0] p-4 pb-12">
        <div ref={mobileCountersRef} className="block justify-evenly gap-[1.2rem]">
          <Image className="mx-auto block h-auto w-[60%] items-center justify-items-center" src="/common/icons/ranking.webp" alt="" />
          <div className="mt-6 grid grid-cols-[repeat(2,minmax(0,2fr))] gap-4">
            <div className="flex aspect-square w-full flex-col items-center justify-evenly rounded-[6.205px] bg-[#b90124] p-[0.8rem]">
              {isInViewport && (
                <div className="text-center font-[Miltonian] text-[40px] leading-[normal] font-normal not-italic tracking-[0.6px] text-white">#{counters.Dehradun}</div>
              )}
              {!isInViewport && <div className="text-center font-[Miltonian] text-[40px] leading-[normal] font-normal not-italic tracking-[0.6px] text-white">#1</div>}

              <h2 className="text-center font-[Mirador800] text-[14px] leading-[normal] font-black tracking-[0.3px] text-white">In Dehradun</h2>
              <h2 className="text-center font-['TT_Chocolates'] text-[12px] leading-[normal] font-normal not-italic tracking-[0.2px] text-white [text-wrap:wrap]">
                Co-Educational Boarding School in Dehradun by Education Today
              </h2>
            </div>
            <div className="flex aspect-square w-full flex-col items-center justify-evenly rounded-[6.205px] bg-[#b90124] p-[0.8rem]">
              {isInViewport && (
                <div className="text-center font-[Miltonian] text-[40px] leading-[normal] font-normal not-italic tracking-[0.6px] text-white">#{counters.Uttrakhand} </div>
              )}
              {!isInViewport && <div className="text-center font-[Miltonian] text-[40px] leading-[normal] font-normal not-italic tracking-[0.6px] text-white">#2</div>}

              <h2 className="text-center font-[Mirador800] text-[14px] leading-[normal] font-black tracking-[0.3px] text-white">
                In Uttrakhand
                <br />
              </h2>
              <h2 className="text-center font-['TT_Chocolates'] text-[12px] leading-[normal] font-normal not-italic tracking-[0.2px] text-white [text-wrap:wrap]">
                Co-Educational Boarding School in North India by Education
                Today
              </h2>
            </div>
            <div className="flex aspect-square w-full flex-col items-center justify-evenly rounded-[6.205px] bg-[#b90124] p-[0.8rem]">
              {isInViewport && (
                <div className="text-center font-[Miltonian] text-[40px] leading-[normal] font-normal not-italic tracking-[0.6px] text-white">#{counters.Dehradun}</div>
              )}
              {!isInViewport && <div className="text-center font-[Miltonian] text-[40px] leading-[normal] font-normal not-italic tracking-[0.6px] text-white">#1</div>}

              <h2 className="text-center font-[Mirador800] text-[14px] leading-[normal] font-black tracking-[0.3px] text-white">
                In North India
                <br />
              </h2>
              <h2 className="text-center font-['TT_Chocolates'] text-[12px] leading-[normal] font-normal not-italic tracking-[0.2px] text-white [text-wrap:wrap]">
                Co-Educational Boarding School in North India by Outlook
              </h2>
            </div>
            <div className="flex aspect-square w-full flex-col items-center justify-evenly rounded-[6.205px] bg-[#b90124] p-[0.8rem]">
              {isInViewport && (
                <div className="text-center font-[Miltonian] text-[40px] leading-[normal] font-normal not-italic tracking-[0.6px] text-white">#{counters.India}</div>
              )}
              {!isInViewport && <div className="text-center font-[Miltonian] text-[40px] leading-[normal] font-normal not-italic tracking-[0.6px] text-white">#4</div>}

              <h2 className="text-center font-[Mirador800] text-[14px] leading-[normal] font-black tracking-[0.3px] text-white">
                In India
                <br />
              </h2>
              <h2 className="text-center font-['TT_Chocolates'] text-[12px] leading-[normal] font-normal not-italic tracking-[0.2px] text-white [text-wrap:wrap]">
                Co-Educational Boarding School in India by Education Today
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
