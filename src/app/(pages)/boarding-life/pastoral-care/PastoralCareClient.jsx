import React from "react";

import Header from "@/components/common/PageHeader";
export default function PastoralCareClient() {
  const bannerText =
    "Growth at Tulas begins with care, support, and endless possibilities";

  return (
    <>
      <Header
        title={"Pastoral Care"}
        subtitle={bannerText}
        headerImg="/pages/boarding-life/pastoral-care/pastoral-care.webp"
        headerImgMobile="/pages/boarding-life/pastoral-care/pastoral-care-mobile.webp"
      />
      <div className="m-auto w-[60%] px-0 py-12 font-['TT_Chocolates'] text-[clamp(18px,1.3vw,45px)] font-thin text-black max-[769px]:w-[80%] max-[769px]:text-[clamp(15px,4.5vw,30px)]">
        <strong className="font-black">
          At Tulas International School, we believe that your well-being is
          just as important as your academics. Our Pastoral Care team is here to
          support you every step of the way, ensuring you feel safe, cared for,
          and encouraged to grow.
        </strong>
        <br />
        <br />
        <ul className="ml-8 list-image">
          <li>
            <strong className="font-black text-[#b90124] font-[TTChocolates]">
              Support in Every Way:
            </strong>{" "}
            Whether it’s emotional, social, or academic, our team is dedicated
            to helping you feel confident and strong. We’re here to guide you
            through any challenges and celebrate your successes.
          </li>
          <br />
          <li>
            <strong className="font-black text-[#b90124] font-[TTChocolates]">
              A Safe, Caring Environment:
            </strong>{" "}
            At TIS, we create a space where kindness and respect are always a
            priority. You’ll always find support from your friends, teachers,
            and staff, no matter what you’re going through.
          </li>
          <br />
          <li>
            <strong className="font-black text-[#b90124] font-[TTChocolates]">
              Mental Health Matters:
            </strong>{" "}
            We understand that life can get tough sometimes. That’s why our
            counsellors are available whenever you need someone to talk to,
            offering guidance and support when you face stress or emotional
            challenges.
          </li>
          <br />
          <li>
            <strong className="font-black text-[#b90124] font-[TTChocolates]">
              Building Friendships for Life:
            </strong>{" "}
            The friendships you make here will stay with you long after
            graduation. We encourage meaningful connections between students and
            alumni that continue to offer support and encouragement throughout
            your life.
          </li>
        </ul>
        <br />
        At TIS, we’re here to make sure you feel truly cared for and
        supported—both inside and outside the classroom.
      </div>
    </>
  );
}
