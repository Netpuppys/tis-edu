import { pageMetadata } from "@/lib/seo";
import Header from "@/components/common/PageHeader";

import React from "react";
import Image from "@/components/common/Image";

const IMAGE_URL = "/pages/events/national-games/";

export const metadata = pageMetadata({
  title: "38th National Games Torch Relay",
  description:
    "See highlights from the 38th National Games Torch Relay held at Tulas International School, Dehradun.",
  path: "/events/national-games/",
});

export default function NationalGames() {
  return (
    <>

      <Header
        title={"38th National Games"}
        subtitle={<>38th National Games Torch Relay at TIS</>}
        headerImg={IMAGE_URL + "nationalbanner-img.webp"}
        headerImgMobile={IMAGE_URL + "nationalbanner-img.webp"}
      />
      <p
        style={{
          fontFamily: "TT Chocolates",
        }}
        className="w-full px-8 md:px-0 md:w-[75%] py-8 md:py-[3%] mx-auto text-justify md:text-center text-[clamp(10px,4.5vw,30px)] font-normal md:text-[clamp(10px,1.3vw,45px)] leading-tight "
      >
        Tulas International School proudly welcomed Tejaswini, the torch of the
        38th National Games Uttarakhand, as part of its historic journey across
        3,823 kilometers, 99 locations, and 13 districts. Flagged off by Hon’ble
        Chief Minister Mr. Pushkar Singh Dhami on December 26, 2024, in
        Haldwani, the torch embodies the spirit of determination and
        excellence—values that define TIS.
      </p>
      <div className="flex pb-4 flex-col md:flex-row w-[90%] md:w-[85%] mx-auto gap-4">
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
      <p
        style={{
          fontFamily: "TT Chocolates",
        }}
        className="w-full px-8 md:px-0 md:w-[75%] py-8 md:py-[3%] mx-auto text-justify md:text-center text-[clamp(10px,4.5vw,30px)] font-normal md:text-[clamp(10px,1.3vw,45px)] leading-tight "
      >
        The torch arrived at Tulas Institute, where it was met with immense
        enthusiasm by students, faculty, and dignitaries. It then continued to
        Tulas International School, greeted by an energetic crowd at the
        football field and a proud NCC contingent. Passing through all the
        sports fields, the event concluded with students capturing the moment
        alongside "Mauli," the official mascot. True to the theme “Sankalp Se
        Shikhar Tak” (From Resolve to the Summit), this moment celebrated the
        perseverance and passion that drive future champions at TIS.
      </p>
    </>
  );
}
