"use client";
import React, { useEffect, useState } from "react";
import Image from "@/components/common/Image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import {
  IoChevronBackOutline,
  IoChevronForwardOutline,
  IoClose,
} from "react-icons/io5";
import { useMobile } from "@/context/MobileContext";

// Portraits also used by the home page "Famous" section live in /common.
const SHARED_IMG = "/common/prominent-personalities/";
const IMAGE_URL = "/pages/prominent-personalities/";

function ProminentPersonalities() {
  const categories = [
    {
      name: "Sports Person / Social Media Influencer",
      subItems: [
        {
          image: SHARED_IMG + "sakshi-malik.webp",
          name: "Sakshi Malik",
          description:
            "(First Indian wrestler to win medal in Rio 2016 Olympics, Olympic bronze medalist in Wrestling, Silver medallist in 2014. Commonwealth Games, Rajiv Gandhi Khel Ratan Awardee 2016, Padma Shri Awardee 2017)",
        },
        {
          image: SHARED_IMG + "vishesh-bhriguvanshi.webp",
          name: "Vishesh Bhriguvanshi",
          description:
            "(Indian Basketball Team Captain & Major FIBA Asia Championship Player. Under his Captaincy Team India won a 3x3 basketball Gold Medal at the Asian Beach Games in 2008)",
        },
        {
          image: SHARED_IMG + "prakashi-tomar.webp",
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
          image: SHARED_IMG + "abhishek-verma.webp",
          name: "Abhishek Verma",
          description:
            "(6th highest world ranking, Arjuna Awardee, Asian Games gold medalist in archery 2013)",
        },
        {
          image: SHARED_IMG + "aditi-gopichand-swami.webp",
          name: "Aditi Gopichand Swami",
          description:
            "(7th highest world ranking, Arjun Awardee, World Champion in archery 2024)",
        },
        {
          image: SHARED_IMG + "jeevan-jyot-singh-teja.webp",
          name: "Jeevan Jyot Singh Teja",
          description: "(Dronacharya Awardee in archery 2022)",
        },
        {
          image: SHARED_IMG + "ojas-pravin-deotale.webp",
          name: "Ojus Devtale",
          description:
            "(9th highest world ranking, Arjun Awardee 2023 and current world champion in archery)",
        },
        {
          image: SHARED_IMG + "rajat-chauhan.webp",
          name: "Rajat Chauhan",
          description:
            "(5th highest world ranking Arjun Awardee 2016 in archery)",
        },
        {
          image: SHARED_IMG + "devendra-singh-bisht.webp",
          name: "Devendra Singh Bisht",
          description: "(under-18 School Indian Football Team Selector)",
        },
        {
          image: SHARED_IMG + "manish-metani.webp",
          name: "Manish Metani",
          description: "(Indian Football Player)",
        },
        {
          image: SHARED_IMG + "saurabh-joshi.webp",
          name: "Saurabh Joshi",
          description: "(Influencer with 30 Million Subscribers on Youtube)",
        },
        {
          image: SHARED_IMG + "arushi-nishank.webp",
          name: "Arushi Nishank",
          description:
            "(Kathak dancer, actor, film producer, environmentalist, TEDx speaker, and National Convener of Sparsh Ganga",
        },
        {
          image: SHARED_IMG + "lakshmi-agarwal.webp",
          name: "Laxmi Agarwal",
          description:
            "(International Women Empowerment Award from the Ministry of Women and Child Development, Founder and President of The Laxmi Foundation, a NGO dedicated to acid attack victims. Deepika Padukone acted in the Biopic film “Chappak” based on her)",
        },
      ],
    },
    {
      name: "Bollywood Actors",
      subItems: [
        {
          image: IMAGE_URL + "chitranshi-rawat.webp",
          name: "Chitranshi Rawat",
          description: "",
        },
        {
          image: IMAGE_URL + "deepti-naval.webp",
          name: "Deepti Naval",
          description: "",
        },
        {
          image: IMAGE_URL + "dipika-chikhlia.webp",
          name: "Dipika Chikhlia",
          description: "",
        },
        {
          image: IMAGE_URL + "ehsaan-qureshi.webp",
          name: "Ahsaan Qureshi",
          description: "",
        },
        {
          image: IMAGE_URL + "gajendra-chauhan.webp",
          name: "Gajendra Chauhan",
          description: "",
        },
        {
          image: IMAGE_URL + "himani-shivpuri.webp",
          name: "Himani Shivpuri",
          description: "",
        },
        {
          image: IMAGE_URL + "ranjeet.webp",
          name: "Ranjeet",
          description: "",
        },
        {
          image: IMAGE_URL + "ila-arun.webp",
          name: "Ila Arun",
          description: "",
        },
        {
          image: IMAGE_URL + "madhur-bhandarker.webp",
          name: "Madhur Bhandarker",
          description: "",
        },
        {
          image: IMAGE_URL + "manish-wadhwa.webp",
          name: "Manish Wadhwa",
          description: "",
        },
        {
          image: IMAGE_URL + "pitabhash-tripathi.webp",
          name: "Pitabhash Tripathy",
          description: "",
        },
        {
          image: IMAGE_URL + "pradeep-rawat.webp",
          name: "Pradeep Rawat",
          description: "",
        },
        {
          image: IMAGE_URL + "rajesh-sharma.webp",
          name: "Rajesh Sharma",
          description: "",
        },
        {
          image: IMAGE_URL + "varun-badola.webp",
          name: "Varun Badola",
          description: "",
        },
        {
          image: IMAGE_URL + "vinay-pathak.webp",
          name: "Vinay Pathak",
          description: "",
        },
        {
          image: IMAGE_URL + "biswajit-chatterjee.webp",
          name: "Biswajit Chatterjee",
          description: "",
        },
        {
          image: IMAGE_URL + "dilip-sen.webp",
          name: "Dilip Sen",
          description: "",
        },
        {
          image: IMAGE_URL + "dino-morea.webp",
          name: "Dino Morea",
          description: "",
        },
        {
          image: IMAGE_URL + "hemant-pandey.webp",
          name: "Hemant Pandey",
          description: "",
        },
        {
          image: IMAGE_URL + "jimmy-shergil.webp",
          name: "Jimmy Shergill",
          description: "",
        },
        {
          image: IMAGE_URL + "kanwaljeet-singh.webp",
          name: "Kanwaljeet Singh",
          description: "",
        },
        {
          image: IMAGE_URL + "khayali.webp",
          name: "Khayali",
          description: "",
        },
        {
          image: IMAGE_URL + "kim-sharma.webp",
          name: "Kim Sharma",
          description: "",
        },
        {
          image: IMAGE_URL + "mohan-agashe.webp",
          name: "Mohan Agashe",
          description: "",
        },
        {
          image: IMAGE_URL + "mousmi-chatterjee.webp",
          name: "Mousmi Chatterjee",
          description: "",
        },
        {
          image: IMAGE_URL + "nassar-abdullah.webp",
          name: "Nassar Abdullah",
          description: "",
        },
        {
          image: IMAGE_URL + "nawab-shah.webp",
          name: "Nawab Shah",
          description: "",
        },
        {
          image: IMAGE_URL + "pooja-bhatt.webp",
          name: "Pooja Bhatt",
          description: "",
        },
        {
          image: IMAGE_URL + "prem-chopra.webp",
          name: "Prem Chopra",
          description: "",
        },
        {
          image: IMAGE_URL + "raja-murad.webp",
          name: "Raza Murad",
          description: "",
        },
        {
          image: IMAGE_URL + "rajeev-nigam.webp",
          name: "Rajeev Nigam",
          description: "",
        },
        {
          image: IMAGE_URL + "rajendra-gupta.webp",
          name: "Rajendra Gupta",
          description: "",
        },
        {
          image: IMAGE_URL + "rajpal-yadav.webp",
          name: "Rajpal Yadav",
          description: "",
        },
        {
          image: IMAGE_URL + "ramesh-sippy.webp",
          name: "Ramesh Sippy",
          description: "",
        },
        {
          image: IMAGE_URL + "raunit-roy.webp",
          name: "Ronit Roy",
          description: "",
        },
        {
          image: IMAGE_URL + "rj-kaavya.webp",
          name: "RJ Kaavya",
          description: "",
        },
        {
          image: IMAGE_URL + "roopa-ganguly.webp",
          name: "Roopa Ganguly",
          description: "",
        },
        {
          image: IMAGE_URL + "saurabh-shukla.webp",
          name: "Saurabh Shukla",
          description: "",
        },
        {
          image: IMAGE_URL + "sharman-joshi.webp",
          name: "Sharman Joshi",
          description: "",
        },
        {
          image: IMAGE_URL + "subhash-ghai.webp",
          name: "Subhash Ghai",
          description: "",
        },
        {
          image: IMAGE_URL + "surendra-pal.webp",
          name: "Surendra Pal",
          description: "",
        },
        {
          image: IMAGE_URL + "sushma-seth.webp",
          name: "Sushma Seth",
          description: "",
        },
        {
          image: IMAGE_URL + "viveck-vaswani.webp",
          name: "Viveck Vaswani",
          description: "",
        },
        {
          image: IMAGE_URL + "yashpal-sharma.webp",
          name: "Yashpal Sharma",
          description: "",
        },
      ],
    },
    {
      name: "Leaders of India",
      subItems: [
        {
          image: SHARED_IMG + "dhan-singh-rawat.webp",
          name: "Shri Dhan Singh Rawat Ji",
          description: "(Minister of Higher Education, Uttarakhand)",
        },
        {
          image: SHARED_IMG + "trivendra-singh-rawat.webp",
          name: "Shri Trivendra Singh Rawat Ji",
          description:
            "(Member of Parliament & Former Chief Minister, Uttarakhand)",
        },
        {
          image: SHARED_IMG + "subodh-uniyal.webp",
          name: "Shri Subodh Uniyal Ji",
          description:
            "(Technical Education and Forest Minister, Uttarakhand.)",
        },
        {
          image: SHARED_IMG + "ramesh-pokhriyal-nishank.webp",
          name: "Dr Ramesh Pokhriyal Nishank Ji",
          description:
            "(Former Union Cabinet Minister for Education, Government of India | Former Chief Minister of Uttarakhand)",
        },
        {
          image: SHARED_IMG + "bhagat-singh-koshyari.webp",
          name: "Shri Bhagat Singh Koshyari Ji",
          description:
            "(Former governor of Maharashtra and Goa, Former Chief Minister of Uttarakhand)",
        },
        {
          image: SHARED_IMG + "dharmendra-pradhan.webp",
          name: "Shri Dharmendra Pradhan Ji",
          description: "(Union Minister of Education for India.)",
        },
        {
          image: SHARED_IMG + "anurag-tripathi.webp",
          name: "Shri Anurag Tripathi Ji",
          description: "(CBSE Secretary Uttarakhand)",
        },
        {
          image: SHARED_IMG + "arvind-pandey.webp",
          name: "Shri Arvind Pandey Ji",
          description: "(MLA, Former Education Minister)",
        },
        {
          image: SHARED_IMG + "namami-bansal.webp",
          name: "Shri Namami Bansal Ji",
          description: "(I.A.S Municipal Commissioner Uttarakhand)",
        },
        {
          image: SHARED_IMG + "abhinav-kumar.webp",
          name: "Shri Abhinav Kumar Ji",
          description: "(ADG and former DGP of Uttarakhand Police)",
        },
        {
          image: SHARED_IMG + "janmejaya-khanduri.webp",
          name: "Shri Janmejaya khanduri Ji",
          description: "(IG Dehradun - Government of India)",
        },
        {
          image: SHARED_IMG + "ashok-kumar.webp",
          name: "Shri Ashok Kumar Ji",
          description: "(Former DGP, Uttarakhand)",
        },
        {
          image: SHARED_IMG + "amit-kumar-sinha.webp",
          name: "Shri Amit Kumar Sinha Ji",
          description: "(ADG, Principal Secretary Sports, Uttarakhand)",
        },
        {
          image: SHARED_IMG + "sunil-uniyal-gama.webp",
          name: "Shri Sunil Uniyal Gama Ji",
          description: "(Former Mayor Municipal Corp, Dehradun.)",
        },
        // {
        //   image: AmandeepKaur,
        //   name: "Shri Amandeep Kaur Ji",
        //   description: "(IRS)",
        // },
        {
          image: SHARED_IMG + "sahdev-singh-pundir.webp",
          name: "Shri Sahdev Singh Pundir Ji",
          description: "(MLA Sahaspur, Uttarakhand)",
        },
      ],
    },
  ];

  const banner = [IMAGE_URL + "banner1.webp", IMAGE_URL + "banner2.webp", IMAGE_URL + "banner3.webp"];
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]?.name);
  const [selectedItem, setSelectedItem] = useState(false);
  useEffect(() => {
    setIsClient(true); // Ensures the component renders only on the client
  }, []);

  const handleBackClick = () => {
    if (swiperInstance) {
      const prevIndex =
        swiperInstance.activeIndex === 0
          ? banner.length - 1
          : swiperInstance.activeIndex - 1;
      swiperInstance.slideTo(prevIndex);
    }
  };
  const { isMobile } = useMobile();
  const handleForwardClick = () => {
    if (swiperInstance) {
      const nextIndex =
        swiperInstance.activeIndex === banner.length - 1
          ? 0
          : swiperInstance.activeIndex + 1;
      swiperInstance.slideTo(nextIndex);
    }
  };
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedItem]);

  return (
    <>
      {!isClient && (
        <div className="w-full h-screen flex justify-center items-center bg-white">
          <div className="loader"></div>
        </div>
      )}
      {isClient && (
        <>
          <div
            className="w-full h-[60vh] min-h-[500px] md:h-screen flex flex-col justify-end"
            style={{
              backgroundImage: `url(/pages/prominent-personalities/background.webp)`,
              backgroundSize: "100% 100%",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="w-full h-[60vh] min-h-[500px] md:h-[calc(100vh-8rem)] overflow-hidden flex flex-col gap-4 md:gap-[4%] justify-center items-center">
              <div
                className={`w-full h-full flex flex-col justify-end items-center relativ`}
              >
                <div className="h-fit w-full">
                  <Swiper
                    onSwiper={setSwiperInstance}
                    onSlideChange={(swiper) => {
                      setActiveIndex(swiper.activeIndex);
                    }}
                    centeredSlides={true}
                    slidesPerView={isMobile ? 1.4 : 2}
                    initialSlide={1}
                  >
                    {banner.map((bannerImg, index) => (
                      <SwiperSlide key={index}>
                        <div
                          className={`flex flex-col w-full rounded-3xl mx-auto h-full transition-all ${
                            activeIndex === index ? "scale-100" : "scale-75"
                          } duration-300`}
                        >
                          <Image
                            src={bannerImg}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
              <div
                className={`w-full h-fit flex gap-[10%] justify-center items-center`}
              >
                <button
                  onClick={handleBackClick}
                  className="bg-[#FFFFFF] w-fit text-[#b90124] text-2xl rounded-full p-3 aspect-square"
                >
                  <IoChevronBackOutline />
                </button>
                <button
                  onClick={handleForwardClick}
                  className="bg-[#FFFFFF] w-fit text-[#b90124] text-2xl rounded-full p-3 aspect-square"
                >
                  <IoChevronForwardOutline />
                </button>
              </div>
              <h1
                style={{
                  textShadow: "0px 5px 16px rgba(0, 0, 0, 0.2)",
                }}
                className="font-[Mirador800] w-full px-4 md:px-0 leading-tight text-center text-[clamp(10px,7vw,60px)] md:text-[clamp(10px,3.2vw,80px)] pb-8 text-white"
              >
                Prominent Personalities
              </h1>
            </div>
          </div>
          <div className="w-full h-full">
            <h2
              className="px-4 md:px-0 py-8 md:py-[3%] text-[clamp(10px,4.5vw,25px)] md:text-[clamp(10px,1.1vw,25px)] text-center w-full"
              style={{
                fontFamily: "TT Chocolates",
              }}
            >
              Tulas International School is a futuristic institution that
              endeavours to
            </h2>
            <div
              style={{
                fontFamily: "TT Chocolates",
              }}
              className="w-[calc(100%-2rem)] md:w-[90%] mx-auto"
            >
              {/* Category Buttons */}
              <div className="flex w-full flex-wrap gap-4 justify-center">
                {categories.map((category, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`px-4 w-full md:w-[calc(33.33%-16px)] py-2 rounded-full shadow-[0px_4px_18.6px_0px_rgba(0,0,0,0.25)] text-[clamp(10px,4.5vw,50px)] md:text-[clamp(10px,1vw,50px)] border border-[#b90124] transition-all ${
                      selectedCategory === category.name
                        ? "bg-[#b90124] text-white"
                        : "bg-white text-[#b90124] "
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              {/* Selected Category Content */}
              <div className="flex py-8 flex-wrap justify-center md:py-[3%] gap-4">
                {categories
                  .find((category) => category.name === selectedCategory)
                  ?.subItems.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedItem(item)}
                      className={`bg-white rounded-lg flex flex-col justify-between items-center overflow-hidden border border-[#b90124] shadow-[0px_4px_25.2px_0px_rgba(0,0,0,0.25)] w-full md:w-[calc(33.33%-16px)]`}
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        className="w-full h-fit aspect-1.5/1 md:aspect-[2/1] object-cover"
                      />
                      <div className="w-full h-fit p-4">
                        <h3 className="uppercase text-[#b90124] text-[clamp(10px,4.5vw,50px)] md:text-[clamp(10px,1.2vw,50px)] leading-tight font-bold mt-2">
                          {item.name}
                        </h3>
                        <div className="text-[clamp(10px,3.8vw,50px)] text-[#494949] italic md:text-[clamp(10px,0.8vw,50px)] mt-1">
                          {item.description}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
          {selectedItem && (
            <div className="fixed z-20 w-full inset-0 flex items-center justify-center bg-black/80">
              <div className="p-5 w-[95%] md:w-[40%] mx-auto h-fit rounded shadow-lg relative">
                <button
                  className="absolute top-2 right-2 bg-[#b90124] text-white aspect-square p-2 rounded-full"
                  onClick={() => setSelectedItem(null)}
                >
                  <IoClose />
                </button>
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-full h-fit rounded"
                />
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}

export default ProminentPersonalities;
