"use client"

import React, { useEffect, useRef } from "react";
import Image from "@/components/common/Image";

const IMAGE_URL = "/common/prominent-personalities/";

function Famous() {
  const sports = [
    {
      image: IMAGE_URL + "sakshi-malik.webp",
      name: "Sakshi Malik",
      description:
        "(First Indian wrestler to win medal in Rio 2016 Olympics, Olympics Bronze Medalist in Wrestling, Silver Medalist in 2014. Commonwealth Games, Rajeev Gandhi Khel Ratan Awardee 2016, Padma Shri Awardee 2017)",
    },
    {
      image: IMAGE_URL + "vishesh-bhriguvanshi.webp",
      name: "Vishesh Bhriguvanshi",
      description:
        "(Indian Basketball Team Captain & Major FIBA Asia Championship Player. Under his Captaincy Team India won a 3x3 basketball Gold Medal at the Asian Beach Games in 2008)",
    },
    {
      image: IMAGE_URL + "prakashi-tomar.webp",
      name: "Prakashi Tomar & Late Ms Chandro Tomar",
      description:
        "(Based on their real life Bhumi Pednekar & Taapsee Pannu acted in the Biopic Movie “Saand ke Aakh” known as Shooter Dadi, 30 National Championship winner)",
    },
    // {
    //   image: AnwarKhan,
    //   name: "Anwar khan",
    //   description: "(Indian team hockey player)",
    // },
    {
      image: IMAGE_URL + "abhishek-verma.webp",
      name: "Abhishek Verma",
      description:
        "(6th Highest World Ranking, Arjuna Awardee, Asian Games Gold Medalist in Archery 2013)",
    },
    {
      image: IMAGE_URL + "aditi-gopichand-swami.webp",
      name: "Aditi Gopichand Swami",
      description:
        "(7th Highest World Ranking, Arjuna Awardee, World Champion in Archery 2024)",
    },
    {
      image: IMAGE_URL + "jeevan-jyot-singh-teja.webp",
      name: "Jeevan Jyot Singh Teja",
      description: "(Dronacharya Awardee in Archery 2022)",
    },
    {
      image: IMAGE_URL + "ojas-pravin-deotale.webp",
      name: "Ojus Devtale",
      description:
        "(9th Highest World Ranking, Arjuna Awardee 2023 and current world champion in Archery)",
    },
    {
      image: IMAGE_URL + "rajat-chauhan.webp",
      name: "Rajat Chauhan",
      description: "(5th Highest World Ranking Arjuna Awardee 2016 in Archery)",
    },
    {
      image: IMAGE_URL + "devendra-singh-bisht.webp",
      name: "Devendra Singh Bisht",
      description: "(under 18 School Indian Football Team Selector)",
    },
    {
      image: IMAGE_URL + "manish-metani.webp",
      name: "Manish Metani",
      description: "(Indian Football Player)",
    },
    {
      image: IMAGE_URL + "saurabh-joshi.webp",
      name: "Saurabh Joshi",
      description: "(Influencer with 30 Million Subscribers on Youtube)",
    },
    {
      image: IMAGE_URL + "arushi-nishank.webp",
      name: "Arushi Nishank",
      description:
        "(Kathak dancer, actor, film producer, environmentalist, TEDx speaker, and National Convener of Sparsh Ganga",
    },
    {
      image: IMAGE_URL + "lakshmi-agarwal.webp",
      name: "Laxmi Agarwal",
      description:
        "(International Women Empowerment Award from the Ministry of Women and Child Development, Founder and President of The Laxmi Foundation, a NGO dedicated to acid attack victims. Deepika Padukone acted in the Biopic movie “Chhapaak” based on her)",
    },
  ];
  const leaders = [
    {
      image: IMAGE_URL + "dhan-singh-rawat.webp",
      name: "Shri Dhan Singh Rawat Ji",
      description: "(Minister of Higher Education, Uttarakhand)",
    },
    {
      image: IMAGE_URL + "trivendra-singh-rawat.webp",
      name: "Shri Trivendra Singh Rawat Ji",
      description:
        "(Member of Parliament & Former Chief Minister, Uttarakhand)",
    },
    {
      image: IMAGE_URL + "subodh-uniyal.webp",
      name: "Shri Subodh Uniyal Ji",
      description: "(Technical Education and Forest Minister, Uttarakhand.)",
    },
    {
      image: IMAGE_URL + "ramesh-pokhriyal-nishank.webp",
      name: "Dr Ramesh Pokhriyal Nishank Ji",
      description:
        "(Former Union Cabinet Minister for Education, Government of India | Former Chief Minister of Uttarakhand)",
    },
    {
      image: IMAGE_URL + "bhagat-singh-koshyari.webp",
      name: "Shri Bhagat Singh Koshyari Ji",
      description:
        "(Former governor of Maharashtra and Goa, Former Chief Minister of Uttarakhand)",
    },
    {
      image: IMAGE_URL + "dharmendra-pradhan.webp",
      name: "Shri Dharmendra Pradhan Ji",
      description: "(Union Minister of Education for India.)",
    },
    {
      image: IMAGE_URL + "anurag-tripathi.webp",
      name: "Shri Anurag Tripathi Ji",
      description: "(CBSE Secretary Uttarakhand)",
    },
    {
      image: IMAGE_URL + "arvind-pandey.webp",
      name: "Shri Arvind Pandey Ji",
      description: "(MLA, Former Education Minister)",
    },
    {
      image: IMAGE_URL + "namami-bansal.webp",
      name: "Shri Namami Bansal Ji",
      description: "(I.A.S Municipal Commissioner Uttarakhand)",
    },
    {
      image: IMAGE_URL + "abhinav-kumar.webp",
      name: "Shri Abhinav Kumar Ji",
      description: "(ADG and former DGP of Uttarakhand Police)",
    },
    {
      image: IMAGE_URL + "janmejaya-khanduri.webp",
      name: "Shri Janmejaya Khanduri Ji",
      description: "(IG Dehradun - Government of India)",
    },
    {
      image: IMAGE_URL + "ashok-kumar.webp",
      name: "Shri Ashok Kumar Ji",
      description: "(Former DGP, Uttarakhand)",
    },
    {
      image: IMAGE_URL + "amit-kumar-sinha.webp",
      name: "Shri Amit Kumar Sinha Ji",
      description: "(ADG, Principal Secretary Sports, Uttarakhand)",
    },
    {
      image: IMAGE_URL + "sunil-uniyal-gama.webp",
      name: "Shri Sunil Uniyal Gama Ji",
      description: "(Former Mayor Municipal Corporation, Dehradun.)",
    },
    // {
    //   image: AmandeepKaur,
    //   name: "Shri Amandeep Kaur Ji",
    //   description: "(IRS)",
    // },
    {
      image: IMAGE_URL + "sahdev-singh-pundir.webp",
      name: "Shri Sahdev Singh Pundir Ji",
      description: "(MLA Sahaspur, Uttarakhand)",
    },
  ];
  const scrollContainerRef = useRef(null);
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    let scrollAmount = 0.5; // Speed of scrolling
    const scroll = () => {
      if (scrollContainer) {
        scrollContainer.scrollLeft += scrollAmount;
        if (
          scrollContainer.scrollLeft >=
          scrollContainer.scrollWidth - scrollContainer.clientWidth
        ) {
          scrollContainer.scrollLeft = 0; // Reset to start for continuous effect
        }
      }
    };
    const interval = setInterval(scroll, 20); // Adjust speed here
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="flex flex-col justify-center items-center" id="9">
      <div className="font-[Mirador800] text-center pt-8 md:pt-[2%] px-4 text-wrap text-[clamp(10px,6.3vw,55px)] md:text-[clamp(10px,2.3vw,55px)] text-[#b90124] w-fit leading-tight md:leading-none z-10">
        Influential Personalities On Campus
      </div>
      <h2 className="text-[#5F5F5F] text-center leading-none font-[darwin-pro] text-[clamp(10px,4.5vw,55px)] pt-6 md:text-[clamp(10px,1.5vw,55px)]">
        Sports Person/Social Media Influencers
      </h2>
      <div className="w-full h-full overflow-hidden whitespace-nowrap">
        <div className="w-full overflow-auto py-6 flex gap-2 md:py-[3%] no-scrollbar">
          {sports.map((sport, index) => (
            <div
              key={index}
              className="relative flex flex-col items-end overflow-hidden border border-[#b90124] rounded-xl min-w-[60%] max-w-[60%] md:max-w-[22vw] md:min-w-[22vw] mx-auto"
            >
              <div className="w-full h-full flex flex-col justify-between">
                <Image
                  src={sport.image}
                  alt={sport.name}
                  className="w-full h-full aspect-1.5/1 object-cover"
                />
              </div>
              <div className="p-[3%] z-20 w-full h-full">
                <h2 className="text-[clamp(10px,3.2vw,50px)] text-wrap md:text-[clamp(10px,1.1vw,50px)] text-[#b90124] font-[TTChocolates] font-extrabold">
                  {sport.name}
                </h2>
                <div className="text-[clamp(10px,2.8vw,50px)] italic text-wrap md:text-[clamp(10px,0.75vw,50px)] text-[#404040] font-[TTChocolates] font-normal">
                  {sport.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <h2 className="text-[#5F5F5F] leading-none text-center font-[darwin-pro] text-[clamp(10px,4.5vw,55px)] md:text-[clamp(10px,1.5vw,55px)]">
        Leaders of India
      </h2>
      <div className="w-full h-full overflow-hidden whitespace-nowrap">
        <div
          ref={scrollContainerRef}
          style={{
            display: "flex",
            overflowX: "auto",
            whiteSpace: "nowrap",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
          className="w-full overflow-auto py-6 flex gap-2 md:py-[3%] no-scrollbar"
        >
          {leaders.map((sport, index) => (
            <div
              key={index}
              className="relative flex flex-col overflow-hidden border border-[#b90124] rounded-xl min-w-[60%] max-w-[60%] md:max-w-[22vw] md:min-w-[22vw] mx-auto"
            >
              <div className="w-full h-full relative flex flex-col justify-between">
                <Image
                  src={sport.image}
                  alt={sport.name}
                  className="w-full h-full aspect-1.5/1 object-cover"
                />
              </div>
              <div className="p-[3%] z-20 w-full h-full">
                <h2 className="text-[clamp(10px,3.2vw,50px)] text-wrap md:text-[clamp(10px,1.1vw,50px)] text-[#b90124] font-[TTChocolates] font-extrabold">
                  {sport.name}
                </h2>
                <div className="text-[clamp(10px,2.8vw,50px)] italic text-wrap md:text-[clamp(10px,0.75vw,50px)] text-[#404040] font-[TTChocolates] font-normal">
                  {sport.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Famous;
