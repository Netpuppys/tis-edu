import { pageMetadata } from "@/lib/seo";
import React from "react";
import Header from "@/components/common/PageHeader";
import Image from "@/components/common/Image";
import SectionHeading from "@/components/common/SectionHeading";

const IMAGE_URL = "/pages/digital-workstations/";

export const metadata = pageMetadata({
  title: "Digital Workstations",
  description:
    "Explore the subject-specific digital workstations at Tulas International School, Dehradun, replacing traditional classrooms with immersive learning spaces.",
  path: "/digital-workstations/",
});

function MentorMentee() {
  const workstations1 = [
    {
      title: "Tagore",
      desc: "(Hindi)",
      logo: IMAGE_URL + "tagore.webp",
    },
    {
      title: "Steve Jobs",
      desc: "(Computer Application)",
      logo: IMAGE_URL + "steve-jobs.webp",
    },
    {
      title: "Einstein",
      desc: "(Junior Sciences)",
      logo: IMAGE_URL + "einstein.webp",
    },
    {
      title: "Shakespeare",
      desc: "(English)",
      logo: IMAGE_URL + "shakespeare.webp",
    },
    {
      title: "Aryabhatta",
      desc: "(Mathematics)",
      logo: IMAGE_URL + "aryabhatta.webp",
    },
    {
      title: "Kabir",
      desc: "(Language)",
      logo: IMAGE_URL + "kabir.webp",
    },
  ];
  const workstations2 = [
    {
      title: "Galileo",
      desc: "(Geography)",
      logo: IMAGE_URL + "galileo.webp",
    },
    {
      title: "Chandragupta",
      desc: "(History)",
      logo: IMAGE_URL + "chandragupta.webp",
    },
    {
      title: "Colours",
      desc: "(Art & Craft)",
      logo: IMAGE_URL + "colors.webp",
    },
    {
      title: "Step Up",
      desc: "(Dance)",
      logo: IMAGE_URL + "step-up.webp",
    },
    {
      title: "Lyrics",
      desc: "(Music)",
      logo: IMAGE_URL + "lyrics.webp",
    },
    {
      title: "Caesar",
      desc: "(Dramatics)",
      logo: IMAGE_URL + "caesar.webp",
    },
    {
      title: "Archimedes",
      desc: "(Science)",
      logo: IMAGE_URL + "archimedes.webp",
    },
  ];
  const workstations3 = [
    {
      title: "Saregama",
      desc: "(Indian Classical Music)",
      logo: IMAGE_URL + "saregama.webp",
    },
    {
      title: "Pythagoras",
      desc: "(Senior Mathematics)",
      logo: IMAGE_URL + "pythagoras.webp",
    },
    {
      title: "Kotler",
      desc: "(Economics)",
      logo: IMAGE_URL + "kotler.webp",
    },
    {
      title: "Ledger",
      desc: "(Accounts)",
      logo: IMAGE_URL + "ledger.webp",
    },
    {
      title: "Dickens",
      desc: "(English)",
      logo: IMAGE_URL + "dickens.webp",
    },
    {
      title: "Encyclopedia",
      desc: "(Junior Library)",
      logo: IMAGE_URL + "encyclopedia.webp",
    },
    {
      title: "Newton",
      desc: "(Chemistry)",
      logo: IMAGE_URL + "newton.webp",
    },
  ];
  return (
    <>
      <Header
        headerImg={IMAGE_URL + "digital-banner.webp"}
        headerImgMobile={IMAGE_URL + "digital-banner.webp"}
        title={"Digital Workstations"}
        subtitle={"Replace the traditional Classrooms"}
      />
      <div className="py-8 md:py-[3%]">
        <p
          style={{
            fontFamily: "TT Chocolates",
          }}
          className="w-full px-8 md:px-0 md:w-[75%] mx-auto text-center text-[clamp(10px,4.5vw,30px)] leading-tight md:text-[clamp(10px,1.3vw,45px)]"
        >
          At Tulas International School, learning isn’t confined to four
          walls—it moves, breathes, and adapts. Instead of traditional
          classrooms, we have dedicated workstations for each subject, designed
          to enhance focus, creativity, and real-world application. From science
          to literature, mathematics to music, every subject has its own space,
          carefully crafted to match its essence. This approach not only makes
          learning more immersive but also encourages students to shift their
          mindset as they move through different disciplines, keeping them
          engaged and intellectually stimulated throughout the day. Here,
          education isn’t just about textbooks—it’s about experiencing knowledge
          in spaces that bring it to life.
        </p>
      </div>

      <SectionHeading>
        The <span className="text-[#b90124]">Workstations</span>
      </SectionHeading>

      <div className="flex flex-col md:flex-row py-8 md:py-[3%] gap-[3%] justify-between w-full px-8 md:px-0 md:w-[75%] mx-auto">
        <div className="flex w-fit flex-col gap-2">
          {workstations1.map((logo, index) => (
            <div
              key={index}
              className="flex gap-3 justify-start items-center w-fit"
            >
              <Image
                src={logo.logo}
                alt={logo.title}
                className="w-[60px] md:w-[70px] h-fit border border-black rounded-full"
              />
              <h6 className="text-black font-[Pacifico] text-[clamp(10px,5vw,30px)] leading-tight md:text-[clamp(10px,1.4vw,45px)]">
                {logo.title}
              </h6>
              <div className="text-black font-[TTChocolates] text-[clamp(10px,3.5vw,30px)] leading-tight md:text-[clamp(10px,1.2vw,45px)]">
                {logo.desc}
              </div>
            </div>
          ))}
        </div>
        <div className="flex w-fit py-2 md:py-0 flex-col gap-2">
          {workstations2.map((logo, index) => (
            <div
              key={index}
              className="flex gap-3 justify-start  items-center w-fit"
            >
              <Image
                src={logo.logo}
                alt={logo.title}
                className="w-[60px] md:w-[70px] h-fit border border-black rounded-full"
              />
              <h6 className="text-black font-[Pacifico] text-[clamp(10px,5vw,30px)] leading-tight md:text-[clamp(10px,1.4vw,45px)]">
                {logo.title}
              </h6>
              <div className="text-black font-[TTChocolates] text-[clamp(10px,3.5vw,30px)] leading-tight md:text-[clamp(10px,1.2vw,45px)]">
                {logo.desc}
              </div>
            </div>
          ))}
        </div>
        <div className="flex w-fit flex-col gap-2">
          {workstations3.map((logo, index) => (
            <div
              key={index}
              className="flex gap-3 justify-start items-center w-fit"
            >
              <Image
                src={logo.logo}
                alt={logo.title}
                className="w-[60px] md:w-[70px] h-fit border border-black rounded-full"
              />
              <h6 className="text-black font-[Pacifico] text-[clamp(10px,5vw,30px)] leading-tight md:text-[clamp(10px,1.4vw,45px)]">
                {logo.title}
              </h6>
              <div className="text-black font-[TTChocolates] text-[clamp(10px,3.5vw,30px)] leading-tight md:text-[clamp(10px,1.2vw,45px)]">
                {logo.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="text-[clamp(10px,7vw,50px)] w-fit mx-auto md:text-[clamp(10px,2.5vw,50px)] text-center font-bold font-[Mirador800]">
        Intelligence + <span className="text-[#b90124]">Character</span>
        <h2
          style={{
            fontFamily: "TT Chocolates",
          }}
          className="w-fit ml-auto text-center text-[clamp(10px,4.5vw,30px)] leading-tight md:text-[clamp(10px,1.3vw,45px)]"
        >
          That is the goal of true education
        </h2>
      </div>
      <div className="flex pt-8 md:pt-[3%] pb-4 flex-col md:flex-row w-[90%] md:w-[85%] mx-auto gap-4">
        <Image
          className="w-full md:w-[50%] object-cover rounded-lg overflow-hidden"
          src={IMAGE_URL + "image1.webp"}
          alt=""
        />
        <Image
          className="w-full md:w-[50%] object-cover rounded-lg overflow-hidden"
          src={IMAGE_URL + "image2.webp"}
          alt=""
        />
      </div>
      <div className="flex pb-8 md:pb-[3%] flex-col md:flex-row w-[90%] md:w-[85%] mx-auto gap-4">
        <Image
          className="w-full md:w-[50%] object-cover rounded-lg overflow-hidden"
          src={IMAGE_URL + "image3.webp"}
          alt=""
        />
        <Image
          className="w-full md:w-[50%] object-cover rounded-lg overflow-hidden"
          src={IMAGE_URL + "image4.webp"}
          alt=""
        />
      </div>
    </>
  );
}

export default MentorMentee;
