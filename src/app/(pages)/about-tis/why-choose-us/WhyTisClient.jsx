"use client";
import React from "react";
import Image from "@/components/common/Image";

const IMAGE_URL = "/pages/about-tis/why-choose-us/";

// Two-column "reasons" layout: headings with a red rule, text and images.
const COLUMN_LEFT = "w-1/2 items-center text-center";
const COLUMN_RIGHT = "w-1/2 items-center text-center max-[769px]:w-full";
const HEADING_ROW = "ml-auto flex";
const LINE_LEFT = "-z-1 h-[5px] w-[150px] self-center bg-[#b90024] mr-0 ml-auto max-[769px]:ml-0";
const LINE_RIGHT = "-z-1 h-[5px] w-[150px] self-center bg-[#b90024] mr-auto ml-0 max-[769px]:mr-0 max-[769px]:w-[80px]";
const H2_LEFT = "flex text-center font-['PF_din_Display'] text-[45px] leading-[normal] font-normal not-italic text-[#b90024] max-[1701px]:text-[40px] max-[769px]:px-[20px] max-[769px]:text-[20px] mr-[10px] ml-auto";
const H2_RIGHT = "flex text-center font-['PF_din_Display'] text-[45px] leading-[normal] font-normal not-italic text-[#b90024] max-[1701px]:text-[40px] max-[769px]:px-[20px] max-[769px]:text-[20px] mr-auto ml-[10px]";
const P_LEFT = "mb-[5em] p-20 text-center font-['PF_din_Display100'] text-[27px] leading-[35px] font-extralight tracking-[0.03em] not-italic text-black max-[1551px]:mb-[3em] max-[1551px]:p-12 max-[1551px]:text-[24px] max-[769px]:mb-[2em] max-[769px]:w-[90%] max-[769px]:p-4 max-[769px]:text-[15px] max-[769px]:leading-[20px] mr-[5%] ml-0";
const P_RIGHT = "mb-[5em] p-20 text-center font-['PF_din_Display100'] text-[27px] leading-[35px] font-extralight tracking-[0.03em] not-italic text-black max-[1551px]:mb-[3em] max-[1551px]:p-12 max-[1551px]:text-[24px] max-[769px]:mb-[2em] max-[769px]:w-[90%] max-[769px]:p-4 max-[769px]:text-[15px] max-[769px]:leading-[20px]";
const IMG_LEFT = "mx-auto mt-auto mb-[5em] block h-auto";
const IMG_RIGHT = "mx-auto mt-auto mb-[5em] block h-auto max-[769px]:w-[80%]";
const BUS_IMG = "ml-auto h-auto max-[769px]:w-[80%]";

export default function WhyTisClient() {
  return (
    <div className="w-full overflow-hidden">
      <div>
        <div style={{ padding: "48% 0 0 0", position: "relative" }}>
          <iframe
            src="https://player.vimeo.com/video/970407036?autoplay=1&loop=1&muted=1&controls=0"
            frameBorder="0"
            allow="autoplay; fullscreen"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
            }}
          />
        </div>

        <h1 className="absolute top-[30vh] mx-auto my-0 w-full text-center font-[Mirador800] text-[60px] leading-[normal] font-black text-white [text-shadow:0px_5px_16px_rgba(0,0,0,0.2)] max-[1401px]:text-[55px] max-[769px]:top-[10vh] max-[769px]:text-[20px]">
          At TIS, you’ll <br />
          experience
        </h1>
      </div>

      <div className="w-full overflow-hidden">
        <div className="w-full text-center">
          <h1 className="relative text-center font-['Zurdo_W01_Regular'] text-[35px] leading-[normal] font-normal not-italic text-[#b90024] max-[769px]:text-[15px]">
            UNEXPECTED FACT #1
            <br />
          </h1>

          <p2 className="relative text-center font-['PF_DIN'] text-[70px] font-normal not-italic text-[#b90024] max-[1701px]:text-[60px] max-[769px]:text-[20px]">
            We love school!
            <br />
            (Yes, really!)
          </p2>

          <h4 className="relative text-center font-['PF_din_Display'] text-[27px] leading-[normal] font-extralight not-italic text-black max-[769px]:text-[15px]">
            What makes TIS students jump<br></br> out of bed in the morning?
          </h4>
        </div>

        <div style={{ padding: "50% 0 0 0", position: "relative" }}>
          <iframe
            src="https://player.vimeo.com/video/970406957?autoplay=1&loop=1&muted=1&controls=0"
            frameBorder="0"
            allow="autoplay; fullscreen"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
            }}
          />
        </div>

        <div className="relative mx-auto mt-16 mb-12 text-center font-['Zurdo_W01_Regular'] text-[30px] leading-[normal] font-normal not-italic text-black max-[1401px]:text-[28px] max-[769px]:mt-8 max-[769px]:mb-6 max-[769px]:text-[15px]">
          At TIS, school is different. It <br />
          isn’t a chore or a competition – 
          <br />
          it&apos;s an opportunity.
          <br />
          And it’s yours 
          <br />
          for the taking.
        </div>

        <h4 className="relative mb-12 text-center font-['PF_DIN'] text-[70px] leading-[normal] font-normal not-italic text-[#b90024] max-[1701px]:text-[60px] max-[769px]:text-[20px]">
          Here are the reasons why <br />
          you should choose Tulas <br />
          International School:
        </h4>

        <div className="max-md:hidden flex">
          <div className={COLUMN_LEFT}>
            <Image className={IMG_LEFT} src={IMAGE_URL + "world-class.webp"} alt="" />
            <div className={HEADING_ROW}>
              <h2 className={H2_LEFT}>All-round Learning and Education at One Place </h2>
              <div className={LINE_LEFT}></div>
            </div>

            <p className={P_LEFT}>
              Our main objective is to train students to realize their full
              potential and become independent learners who are fully aware of
              their social, moral, and cultural obligations towards
              themselves, others, and the nation at large. As one of
              Dehradun’s top boarding schools, we want to bring about a
              transformation in students not only in Academics but also in
              their mental, emotional, spiritual, and creative thinking
              processes.
            </p>
            <br />
            <Image className={IMG_LEFT} src={IMAGE_URL + "affiliated.webp"} alt="" />
            <div className={HEADING_ROW}>
              <h2 className={H2_LEFT}>Social Life </h2>
              <div className={LINE_LEFT}></div>
            </div>

            <p className={P_LEFT}>
              It takes a village to raise a child. Traditionally, the town
              constituted a big joint family and the surrounding community.
              There was no shortage of people with aunts, uncles, siblings,
              grandparents, and other members living together. In the modern
              world, with nuclear families, children are raised in an
              environment with fewer than four people in the house and
              sometimes a small group of peers in the neighborhood. In such a
              context, boarding schools offer a ‘village’ where children can
              grow up, study, and learn things while living in a great family
              setting of peers, elders, and juniors.
            </p>
            <br />
            <Image className={IMG_LEFT} src={IMAGE_URL + "holistic-education.webp"} alt="" />
            <div className={HEADING_ROW}>
              <h2 className={H2_LEFT}>24/7 Learning </h2>
              <div className={LINE_LEFT}></div>
            </div>

            <p className={P_LEFT}>
              Children are always learning, whether in the classroom or through informal interactions with peers, teachers, coaches,
              and instructors. This is where an excellent and high-quality
              boarding school gives the finest setting for learning academics,
              skills, and life lessons. Tulas International School
              recognizes the quick rate at which children may learn and
              develop their personalities and character. Our complete
              atmosphere fosters your child&apos;s physical, emotional, and
              cerebral development, ensuring they get both organised
              instruction and daily experiences.
            </p>
            <br />
            <Image className={IMG_LEFT} src={IMAGE_URL + "fully-residential.webp"} alt="" />

            <div className={HEADING_ROW}>
              <h2 className={H2_LEFT}> Higher Education Opportunities </h2>
              <div className={LINE_LEFT}></div>
            </div>
            <p className={P_LEFT}>
              Tulas International School and Tulas Institute are
              one-stop destinations for your child&apos;s comprehensive
              education. Tulas Institute of Engineering and Management
              allows students to continue their study after completing their
              senior school examinations at TIS. Tulas Institute, one of
              Uttarakhand&apos;s best management colleges, guarantees that
              parents don&apos;t have to worry about their children&apos;s
              further education by ensuring a smooth transition from school to
              college.
            </p>
          </div>

          <div className="h-auto w-[5px] rounded-[20px] bg-black max-[769px]:ml-[10px]"></div>
          <div className={COLUMN_RIGHT}>
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}>
                World-Class Teaching Tailored to make Students Future-Ready
              </h2>
            </div>
            <p className={P_RIGHT}>
              Driven by a PAN India curriculum and a common framework for
              education, Tulas is affiliated with the CBSE which is a
              futuristic board and keeps pace with changing educational
              reforms and a rapidly evolving environment. The faculty of the
              school is one of its notable strengths. We have highly qualified teachers with extensive experience in CBSE curriculum delivery. Our
              teachers come from different parts of the country. They are
              trained regularly to identify each student’s skill sets and
              teach in a manner that enhances their use of multiple
              intelligences.
            </p>
            <br />
            <Image
              className={IMG_RIGHT}
              src={IMAGE_URL + "all-learning.webp"}
              alt=""
              style={{ marginBlockEnd: "10rem" }}
            />
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}> Affiliated to CBSE New Delhi</h2>
            </div>

            <p className={P_RIGHT}>
              Our main objective is to train students to realize their full
              potential and become independent learners who are fully aware of
              their social, moral, and cultural obligations towards
              themselves, others, and the nation at large. As one of
              Dehradun’s top boarding schools, we want to bring about a
              transformation in students not only in Academics but also in
              their mental, emotional, spiritual, and creative thinking
              processes.
            </p>
            <br />
            <Image src={IMAGE_URL + "bus.webp"} alt="" className={BUS_IMG} />
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}> Holistic Education</h2>
            </div>

            <p className={P_RIGHT}>
              Tulas International School immerses your kid in a holistic
              learning environment, combining academics with enough leisure
              for athletics, arts, music, and other extracurricular
              activities. We continuously monitor and foster your child&apos;s
              natural interests and skills thanks to our committed teaching
              team. Our programs also include the Charity Program Society and
              the International Award for Young People (IAYP), which promote
              community service, leadership, and personal development.
            </p>
            <br />
            <Image
              className={IMG_RIGHT}
              src={IMAGE_URL + "24-7l-earning.webp"}
              alt=""
              style={{ marginBlockEnd: "10rem" }}
            />
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}> Fully Residential & Co-ed</h2>
            </div>

            <p className={P_RIGHT}>
              TIS is a fully residential co-ed school with excellent
              infrastructure and all modern amenities as befits the stature of
              one of Dehradun’s best co-ed CBSE boarding schools. We are
              located in Dehradun, which is considered the best site for
              school education. As a leading boarding school, we provide an
              unmatched experience through rigorous academics, intense sports
              and extracurricular activities, and strong bonds among peers,
              juniors, and seniors.
            </p>
            <Image
              className={IMG_RIGHT}
              src={IMAGE_URL + "higher-education.webp"}
              alt=""
              style={{ marginBlockEnd: "5rem" }}
            />
          </div>
        </div>
        <div className="md:hidden flex">
          <div className="h-auto w-[5px] rounded-[20px] bg-black max-[769px]:ml-[10px]"></div>
          <div className={COLUMN_RIGHT}>
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}>
                {" "}
                World-Class Teaching Tailored to make Students Future-Ready
              </h2>
            </div>
            <p className={P_RIGHT}>
              Driven by a PAN India curriculum and a common framework for
              education, Tulas is affiliated with the CBSE which is a
              futuristic board and keeps pace with changing educational
              reforms and a rapidly evolving environment. The faculty of the
              school is one of its notable strengths. We have excellent
              teachers compared to the other top schools in Dehradun. Our
              teachers come from different parts of the country. They are
              trained regularly to identify each student’s skill sets and
              teach in a manner that enhances their use of multiple
              intelligences.
            </p>
            <br />
            <Image className={IMG_RIGHT} src={IMAGE_URL + "world-class.webp"} alt="" />
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}>All-round Learning and Education at One Place </h2>
            </div>

            <p className={P_RIGHT}>
              Our main objective is to train students to realize their full
              potential and become independent learners who are fully aware of
              their social, moral, and cultural obligations towards
              themselves, others, and the nation at large. As one of
              Dehradun’s top boarding schools, we want to bring about a
              transformation in students not only in Academics but also in
              their mental, emotional, spiritual, and creative thinking
              processes.
            </p>
            <Image className={IMG_RIGHT} src={IMAGE_URL + "all-learning.webp"} alt="" />
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}> Affiliated to CBSE New Delhi</h2>
            </div>

            <p className={P_RIGHT}>
              Our main objective is to train students to realize their full
              potential and become independent learners who are fully aware of
              their social, moral, and cultural obligations towards
              themselves, others, and the nation at large. As one of
              Dehradun’s top boarding schools, we want to bring about a
              transformation in students not only in Academics but also in
              their mental, emotional, spiritual, and creative thinking
              processes.
            </p>
            <br />
            <Image className={IMG_RIGHT} src={IMAGE_URL + "affiliated.webp"} alt="" />
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}>Social Life </h2>
            </div>

            <p className={P_RIGHT}>
              It takes a village to raise a child. Traditionally, the town
              constituted a big joint family and the surrounding community.
              There was no shortage of people with aunts, uncles, siblings,
              grandparents, and other members living together. In the modern
              world, with nuclear families, children are raised in an
              environment with fewer than four people in the house and
              sometimes a small group of peers in the neighborhood. In such a
              context, boarding schools offer a ‘village’ where children can
              grow up, study, and learn things while living in a great family
              setting of peers, elders, and juniors.
            </p>
            <Image src={IMAGE_URL + "bus.webp"} alt="" className={BUS_IMG} />
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}> Holistic Education</h2>
            </div>

            <p className={P_RIGHT}>
              Tulas International School immerses your kid in a holistic
              learning environment, combining academics with enough leisure
              for athletics, arts, music, and other extracurricular
              activities. We continuously monitor and foster your child&apos;s
              natural interests and skills thanks to our committed teaching
              team. Our programs also include the Charity Program Society and
              the International Award for Young People (IAYP), which promote
              community service, leadership, and personal development.
            </p>
            <br />
            <Image className={IMG_RIGHT} src={IMAGE_URL + "holistic-education.webp"} alt="" />
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}>24/7 Learning </h2>
            </div>
            <p className={P_RIGHT}>
              A child&apos;s versatile mind is always learning, whether in the
              classroom or via informal contact with peers, teachers, coaches,
              and instructors. This is where an excellent and high-quality
              boarding school gives the finest setting for learning academics,
              skills, and life lessons. Tulas International School
              recognizes the quick rate at which children may learn and
              develop their personalities and character. Our complete
              atmosphere fosters your child&apos;s physical, emotional, and
              cerebral development, ensuring they get both organised
              instruction and daily experiences.
            </p>
            <Image className={IMG_RIGHT} src={IMAGE_URL + "24-7l-earning.webp"} alt="" />
            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT} style={{ marginLeft: "1rem" }}>
                {" "}
                Fully Residential & Co-ed
              </h2>
            </div>

            <p className={P_RIGHT}>
              TIS is a fully residential co-ed school with excellent
              infrastructure and all modern amenities as befits the stature of
              one of Dehradun’s best co-ed CBSE boarding schools. We are
              located in Dehradun, which is considered the best site for
              school education. As a leading boarding school, we provide an
              unmatched experience through rigorous academics, intense sports
              and extracurricular activities, and strong bonds among peers,
              juniors, and seniors.
            </p>
            <Image className={IMG_RIGHT} src={IMAGE_URL + "fully-residential.webp"} alt="" />

            <div className={HEADING_ROW}>
              <div className={LINE_RIGHT}></div>
              <h2 className={H2_RIGHT}> Higher Education Opportunities </h2>
            </div>
            <p className={P_RIGHT}>
              Tulas International School and Tulas Institute are
              one-stop destinations for your child&apos;s comprehensive
              education. Tulas Institute of Engineering and Management
              allows students to continue their study after completing their
              senior school examinations at TIS. Tulas Institute, one of
              Uttarakhand&apos;s best management colleges, guarantees that
              parents don&apos;t have to worry about their children&apos;s
              further education by ensuring a smooth transition from school to
              college.
            </p>
            <Image className={IMG_RIGHT} src={IMAGE_URL + "higher-education.webp"} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
