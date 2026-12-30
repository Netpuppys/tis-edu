"use client";
import React from "react";
import SectionHeading from "@/components/common/SectionHeading";
import Header from "@/components/common/PageHeader";
const CarouselCard = ({ title, description }) => {
  return (
    <div className="mx-auto flex h-[300px] w-[300px] flex-col items-center justify-center rounded-[10px] bg-[#b90124] text-center text-white shadow-[0_4px_8px_rgba(0,0,0,0.1)] max-[1551px]:h-[250px] max-[1551px]:w-[250px] max-[769px]:mr-0 max-[769px]:ml-4 max-[769px]:h-[100px] max-[769px]:w-[100px] max-[769px]:flex-[0_0_auto]">
      <h3 className="m-0 text-center font-[Miltonian] text-[55px] font-normal max-[769px]:text-[20px] max-[769px]:font-thin">{title}</h3>
      <div>{description}</div>
    </div>
  );
};
function HeadmasterClient() {
  return (
    <>
      <Header
        title={"Principal's Profile"}
        headerImg="/pages/about-tis/principal-message/headmaster-header.webp"
        headerImgMobile="/pages/about-tis/principal-message/headmaster-header-mobile.webp"
        subtitle={
          "A Principal shapes dreams, building a foundation for lifelong success"
        }
      />
      <div className="py-8 md:py-14">
        <SectionHeading className="text-[clamp(10px,6.5vw,50px)] px-4 w-fit mx-auto md:text-[clamp(10px,2.5vw,50px)] text-center font-bold font-[Mirador800]">
          Mr. Raman <span className="text-[#b90124]">Koushal</span>
        </SectionHeading>
        <p
          style={{ fontFamily: "TT Chocolates" }}
          className="w-full px-8 md:px-0 md:w-[75%] pt-8 md:pt-14 mx-auto text-justify md:text-center text-[clamp(10px,4.5vw,30px)] font-normal md:text-[clamp(10px,1.3vw,45px)] leading-tight"
        >
          Mr. Raman Koushal, an illustrious luminary in the domain of education,
          and a distinguished faculty member within the hallowed halls of our
          English department. Mr. Koushal, transcends the conventional role. He
          is a paragon of leadership, leading with the highest echelons of
          excellence. His unwavering devotion to our institution, its erudite
          students, and the erudite faculty, has been pivotal in sculpting the
          trajectory of our school. His leadership is characterized by an
          extraordinary fusion of visionary acumen, unwavering zeal, and a
          boundless commitment to unerring excellence. Under his sagacious
          tutelage, our school has consistently demonstrated preeminence across
          diverse academic domains.
          <br />
          <br /> Mr. Koushal himself stands adorned with a plethora of awards
          and accolades, a testament to his invaluable contributions to the
          sphere of education. His virtuosity in the English language and the
          nuanced tapestry of literature has greatly enriched the pedagogical
          voyage of our students, elevating him to the status of an exemplar for
          both the esteemed faculty and the burgeoning student body. As we
          commemorate Mr. Koushal’s seven years of indefatigable service, we
          eagerly anticipate an enduring legacy of his extraordinary
          stewardship. His ardor for the pursuit of knowledge and his
          indefatigable commitment to nurturing the forthcoming generation of
          leaders serve as a wellspring of inspiration to us all. Indeed, we are
          profoundly fortunate to have Mr. Raman Koushal at the helm, guiding us
          towards a future that is not only brighter but also enriched with
          enlightenment.
        </p>
      </div>

      {/* <div className="carousel-containers">
        <CarouselCard
          title="#1"
          description=<>
            Ranked #1 Best
            <br /> Boarding School
            <br /> (Niche 2023 Best <br />
            High Schools)
          </>
        />
        <CarouselCard title="341" description="students" />
        <CarouselCard title="4:1" description="student:adult ratio" />
        <CarouselCard
          title="37%"
          description=<>
            of students receive
            <br /> financial aid
          </>
        />
      </div> */}
    </>
  );
}

export default HeadmasterClient;
