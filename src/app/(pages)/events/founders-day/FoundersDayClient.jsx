"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "@/components/common/Image";
import Header from "@/components/common/PageHeader";

const IMAGE_URL = "/pages/events/founders-day/";

export default function EventConfluencePage() {
  const [selectedCard, setSelectedCard] = useState(null);
  const scrollRef = useRef(null);
  const [currentMainImage, setCurrentMainImage] = useState(null);

  useEffect(() => {
    if (selectedCard) {
      setCurrentMainImage(selectedCard.image); // Initialize main image when a card is selected
    }
  }, [selectedCard]);

  const card = [
    {
      id: 1,
      title: "10th Annual Founders Day - 2024",
      image: IMAGE_URL + "annual10.webp",
      groupImage: [
        IMAGE_URL + "annual10-1.webp",
        IMAGE_URL + "annual10-2.webp",
        IMAGE_URL + "annual10-3.webp",
        IMAGE_URL + "annual10-4.webp",
        IMAGE_URL + "annual10-5.webp",
        IMAGE_URL + "annual10-6.webp",
        IMAGE_URL + "annual10-7.webp",
        IMAGE_URL + "annual10-8.webp",
      ],
      description:
        "Rooted in timeless values, our 10th Founders Day celebrated the epic Ramayana, with our chief guest Sh. Naresh Bansal and special guest Mr. Sarabjot Singh guiding us through its enduring lessons.",
    },
    {
      id: 2,
      title: "9th Annual Founders Day - 2023",
      image: IMAGE_URL + "annual9.webp",
      groupImage: [
        IMAGE_URL + "annual9-1.webp",
        IMAGE_URL + "annual9-2.webp",
        IMAGE_URL + "annual9-3.webp",
        IMAGE_URL + "annual9-4.webp",
        IMAGE_URL + "annual9-5.webp",
        IMAGE_URL + "annual9-6.webp",
        IMAGE_URL + "annual9-7.webp",
        IMAGE_URL + "annual9-8.webp",
      ],
      description:
        "On our 9th Founders Day we celebrated the art and wisdom of Tagore along with our chief guest Mr. Nitish Kumar and our guest of honour, Ms. Ridhima Pandey and Mr. Shivank Verma.",
    },
    // {
    //   id: 3,
    //   title: "8th Annual Founders Day - 2022",
    //   image: Annual8,
    //   groupImage: [
    //     Annual8Img1,
    //     Annual8Img2,
    //     Annual8Img3,
    //     Annual8Img4,
    //     Annual8Img5,
    //     Annual8Img6,
    //     Annual8Img7,
    //     Annual8Img8,
    //   ],
    //   description:
    //     "Roaring with pride, our 8th Founders Day honored the courage and leadership of the Lion King. With our chief guest Col. Vikram Kadyan and our special guest Hawaldar Joginder Kumar made this day unforgettable.",
    // },
    {
      id: 4,
      title: "6th Annual Founders Day - 2019",
      image: IMAGE_URL + "annual6.webp",
      groupImage: [
        IMAGE_URL + "annual6-1.webp",
        IMAGE_URL + "annual6-2.webp",
        IMAGE_URL + "annual6-3.webp",
        IMAGE_URL + "annual6-4.webp",
        IMAGE_URL + "annual6-5.webp",
        IMAGE_URL + "annual6-6.webp",
        IMAGE_URL + "annual6-7.webp",
        IMAGE_URL + "annual6-8.webp",
      ],
      description:
        "Magic, dreams, and inspiration. On our 6th Founders Day we brought Aladdin’s wonder to life, with chief guest Sh. Anurag Tripathi and our special guest LtCdr. Payal Gupta and Dr. Sanjay Prakash Saxena lighting the way.",
    },
    {
      id: 5,
      title: "4th Annual Founders Day - 2018",
      image: IMAGE_URL + "annual4.webp",
      groupImage: [
        IMAGE_URL + "annual4-1.webp",
        IMAGE_URL + "annual4-2.webp",
        IMAGE_URL + "annual4-3.webp",
        IMAGE_URL + "annual4-4.webp",
        IMAGE_URL + "annual4-5.webp",
        IMAGE_URL + "annual4-6.webp",
        IMAGE_URL + "annual4-7.webp",
        IMAGE_URL + "annual4-8.webp",
      ],
      description:
        "Love, courage, and resilience, our 4th Founders Day, inspired by Laila Majnu, was made unforgettable by Ms. Laxmi Agarwal’s empowering presence.",
    },
    {
      id: 6,
      title: "3rd Annual Founders Day - 2017",
      image: IMAGE_URL + "annual3.webp",
      groupImage: [
        IMAGE_URL + "annual3-1.webp",
        IMAGE_URL + "annual3-2.webp",
        IMAGE_URL + "annual3-3.webp",
        IMAGE_URL + "annual3-4.webp",
        IMAGE_URL + "annual3-5.webp",
        IMAGE_URL + "annual3-6.webp",
        IMAGE_URL + "annual3-7.webp",
        IMAGE_URL + "annual3-8.webp",
      ],
      description:
        "Where stories came alive on the street, our 3rd Founders Day honored the art of Nukkad Natak with Sh. Arvind Pandey (Minister for Primary Education), celebrating community and creativity.",
    },
    // {
    //   id: 7,
    //   title: "2nd Annual Founders Day - 2016",
    //   image: Annual2,
    //   groupImage: [
    //     Annual2Img1,
    //     Annual2Img2,
    //     Annual2Img3,
    //     Annual2Img4,
    //     Annual2Img5,
    //     Annual2Img6,
    //     Annual2Img7,
    //     Annual2Img8,
    //   ],
    //   description:
    //     "Embracing the power of nature, our 2nd Founders Day honored the Four Main Elements, with Justice Vijendra Jain guiding our celebration of balance and strength.",
    // },
    // {
    //   id: 8,
    //   title: "1st Annual Founders Day - 2015",
    //   image: Annual1,
    //   groupImage: [
    //     Annual1Img1,
    //     Annual1Img2,
    //     Annual1Img3,
    //     Annual1Img4,
    //     Annual1Img5,
    //     Annual1Img6,
    //     Annual1Img7,
    //     Annual1Img8,
    //   ],
    //   description:
    //     "Launching a legacy of inspiration, our 1st Founders Day celebrated the Famous Personalities whose stories continue to shape our journey.",
    // },
  ];
  return (
    <>

      <Header
        title={"Founder's Day"}
        subtitle={
          <>
            Celebrating leadership and teamwork at our{" "}
            <strong className="font-black font-[HelveticaBold]">
              Annual Founder's Day
            </strong>
          </>
        }
        headerImg={IMAGE_URL + "banner.webp"}
        headerImgMobile={IMAGE_URL + "banner-mobile.webp"}
      />
      <p
        style={{
          fontFamily: "TT Chocolates",
        }}
        className="w-full px-8 md:px-0 md:w-[75%] py-8 md:py-14 mx-auto text-justify md:text-center text-[clamp(10px,4.5vw,30px)] font-normal md:text-[clamp(10px,1.3vw,45px)] leading-tight "
      >
        Celebrating Growth, Creativity, and Unity – TIS Founder's Day: Honouring
        the Past, Shaping the Future!
        <br />
        <br />
        At TIS, Founders Day isn’t just about honouring our founders. It’s a time
        to celebrate how far we’ve come, the progress we’ve made, and the
        achievements of our students over the past year. We celebrate it right
        before the Diwali break in a unique way.
        <br />
        <br />
        Each year, we choose a new theme for the event. Past themes have
        included stories like Ramayana, Aladdin, Laila-Majnu, and figures like
        Rabindranath Tagore etc. What makes Founders Day even more exciting is
        that about 70% of our students work together for 60 days to create an
        amazing play based on the theme. From writing the script to designing
        the set and costumes, students are involved in every step.
        <br />
        <br />
        In addition to the play, students also organize a fun fest filled with
        exciting activities, games, and food stalls. This gives them a chance to
        take on responsibilities and work together. There are also exhibitions
        on subjects like IT, science, and social science, where students can
        showcase their creativity and knowledge in front of the school
        community.
        <br />
        <br />
        <span ref={scrollRef}>
          At TIS, Founders Day is not just about the past, but about celebrating
          our journey, growth, and the future we’re building together.
        </span>
      </p>

      <div className="w-[90%] md:w-[80%] mx-auto">
        {!selectedCard ? (
          <div className="pb-8 md:pb-14 w-full flex flex-wrap gap-4 justify-center">
            {card.map((cards, index) => (
              <div
                key={index}
                onClick={() => {
                  setSelectedCard(cards);
                  scrollRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className={`${
                  index === 0 || index === 1
                    ? "w-full md:w-[calc(50%-16px)]"
                    : "w-full md:w-[calc(33.33%-16px)]"
                } group cursor-pointer relative aspect-[1.2/1] flex flex-col gap-2 justify-end hover:justify-center items-center px-[2%] overflow-hidden rounded-xl`}
              >
                <Image
                  src={cards.image}
                  alt={cards.title}
                  className="w-full h-full object-cover absolute"
                />
                <div className="absolute z-10 bg-[#b90124]/70 w-full h-full transition-all ease-in duration-700 translate-y-full group-[:hover]:translate-y-0"></div>
                <div className="absolute z-20">
                  <h3 className="font-[TTChocolatesBold] w-fit mx-auto text-[clamp(10px,5vw,50px)] md:text-[clamp(10px,1.5vw,50px)] leading-tight text-white text-center">
                    {cards.title}
                  </h3>
                  <div
                    className="hidden group-[:hover]:flex translate-y-full group-[:hover]:translate-y-0 max-w-[70%] px-4 mx-auto text-[clamp(10px,3.5vw,50px)] md:text-[clamp(10px,1vw,50px)] leading-tight text-white text-center"
                    style={{
                      fontFamily: "TT Chocolates",
                    }}
                  >
                    {cards.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <h2 className="text-[clamp(10px,7vw,60px)] md:text-[clamp(10px,2.5vw,50px)] leading-tight font-[Mirador800]">
              <span className="text-[#b90124]">
                {selectedCard.title.split(" ")[0]}
              </span>{" "}
              {selectedCard.title.split(" ").slice(1).join(" ")}
            </h2>
            <div className="w-full md:w-[70%] pb-5 md:pb-10 text-[clamp(10px,4.5vw,30px)] md:text-[clamp(10px,1.3vw,45px)] leading-tight font-[TTChocolates]">
              {selectedCard.description}
            </div>
            <div className="flex flex-col md:flex-row w-full mx-auto gap-8">
              {/* Main Image & Details */}
              <div className="w-full md:w-2/3 border-2 rounded-md overflow-hidden border-[#b90124]">
                <Image
                  src={currentMainImage || selectedCard.image}
                  alt={selectedCard.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Group Images */}
              <div className="w-full md:w-1/3 grid grid-cols-2 gap-2">
                {selectedCard.groupImage.map((img, idx) => (
                  <div
                    key={idx}
                    className="cursor-pointer bg-black w-full h-full"
                  >
                    <Image
                      src={img}
                      alt=""
                      onClick={() => setCurrentMainImage(img)} // Update the main image on click
                      className="hover:opacity-80 w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Other Cards */}
            <div className="w-full py-8 md:py-14">
              <div className="flex flex-wrap justify-center gap-4">
                {card
                  .filter((cards) => cards.id !== selectedCard?.id) // assuming each card has a unique id
                  .map((cards, index) => (
                    <div
                      key={index}
                      onClick={() => {
                        setSelectedCard(cards);
                        scrollRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }} // Ensure selectedCard is updated properly
                      className="w-full md:w-[calc(25%-16px)] group cursor-pointer relative aspect-[1.2/1] flex flex-col gap-2 justify-end hover:justify-center items-center px-[2%] overflow-hidden rounded-md"
                    >
                      <Image
                        src={cards.image}
                        alt={cards.title}
                        className="w-full h-full object-cover absolute"
                      />
                      <div className="absolute z-10 bg-[#b90124]/70 w-full h-full transition-all ease-in duration-700 translate-y-full group-[:hover]:translate-y-0"></div>
                      <div className="absolute z-20">
                        <h3 className="font-[TTChocolatesBold] w-fit mx-auto text-[clamp(10px,4.5vw,50px)] md:text-[clamp(10px,1.2vw,50px)] leading-tight text-white text-center">
                          {cards.title}
                        </h3>
                        <div
                          className="hidden group-[:hover]:flex translate-y-full group-[:hover]:translate-y-0 max-w-[70%] px-4 mx-auto text-[clamp(10px,3vw,50px)] md:text-[clamp(10px,0.8vw,50px)] leading-tight text-white text-center"
                          style={{
                            fontFamily: "TT Chocolates",
                          }}
                        >
                          {cards.description}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>

    </>
  );
}
