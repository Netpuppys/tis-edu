import { pageMetadata } from "@/lib/seo";
import Header from "@/components/common/PageHeader";
import React from "react";
import GoogleReviews from "@/components/pages/home/GoogleReviews";
import ParentsReviews from "@/components/pages/home/ParentsReviews";

export const metadata = pageMetadata({
  title: "Parent's Testimonials",
  description:
    "Read what parents have to say about Tulas International School, a CBSE co-ed boarding school in Dehradun known for its holistic student care.",
  path: "/parent-testimonial/",
});

function page() {
  return (
    <>
      <Header
        title={"Parent's Testimonial"}
        subtitle={"Why is TIS the best choice for your child?"}
        headerImg="/pages/parent-testimonial/banner.webp"
        headerImgMobile="/pages/parent-testimonial/banner-mobile.webp"
      />
      <p
        style={{
          fontFamily: "TT Chocolates",
        }}
        className="w-full px-8 md:px-0 md:w-[75%] py-8 md:py-14 mx-auto text-justify md:text-center text-[clamp(10px,4.5vw,30px)] font-normal md:text-[clamp(10px,1.3vw,45px)] leading-tight "
      >
        At Tulas, we believe in shaping the leaders of tomorrow. But don’t just
        take our word for it, listen to the heartfelt stories of our parents as
        they share their experiences. Hear from them about the warmth and
        dedication of our teachers and all the exciting opportunities their kids
        have found here. Discover how Tulas has made a lasting impact, not just
        on their academic journey, but on their overall growth and future.
      </p>
      <GoogleReviews />
      <div className="w-full h-full py-8 md:py-14">
        <ParentsReviews />
      </div>
    </>
  );
}

export default page;
