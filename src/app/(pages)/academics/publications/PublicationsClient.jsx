"use client";
import { useEffect } from "react";
import Header from "@/components/common/PageHeader";
import Image from "@/components/common/Image";
import { Download } from "@mui/icons-material";

const IMAGE_URL = "/pages/academics/publications/";

export default function Publication() {

  useEffect(() => {
    // Initialize Publuu Viewer when the component mounts
    const initPubluuViewer = () => {
      const id = "publuu-viewer-popup";
      let popup = document.getElementById(id);

      if (!popup) {
        popup = document.createElement("div");
        popup.id = id;
        popup.style.cssText =
          "visibility:hidden;z-index:99999;position:fixed;top:0;right:0;bottom:0;left:0;background:rgba(0, 0, 0, 0.7);opacity:0;transition:all 500ms ease-in-out;";

        const internalElem = document.createElement("div");
        internalElem.style.cssText =
          "position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#fff;border-radius:5px;width:80%;max-width:1345px;height:90%;max-height:850px;padding:0px;";
        popup.appendChild(internalElem);

        const closeBtn = document.createElement("a");
        closeBtn.href = "";
        closeBtn.innerHTML = "&times;";
        closeBtn.style.cssText =
          "position: absolute; top: -10px; right: -10px; text-decoration: none; width: 24px; height: 24px; font-size: 19px; font-weight: 700; color: rgb(0 0 0); border-radius: 50%; background: white; text-align: center; line-height: 24px; padding-left: 1px;";
        internalElem.appendChild(closeBtn);

        closeBtn.addEventListener("click", (event) => {
          event.preventDefault();
          closePopup();
        });

        const iframe = document.createElement("iframe");
        iframe.setAttribute("allowFullScreen", "");
        iframe.allow = "clipboard-write";
        iframe.style.cssText =
          "width:100%;height:100%;border:0;border-radius: 5px;";
        internalElem.appendChild(iframe);

        document.body.appendChild(popup);
      }

      const showPopup = (url) => {
        const iframe = popup.getElementsByTagName("iframe")[0];
        iframe.src = url;

        popup.style.visibility = "visible";
        popup.style.opacity = "1";
      };

      const closePopup = () => {
        const iframe = popup.getElementsByTagName("iframe")[0];
        popup.style.visibility = "hidden";
        popup.style.opacity = "0";

        if (!iframe) return;

        setTimeout(
          () =>
            (iframe.src += `${
              iframe.src.indexOf("?") === -1 ? "?" : "&"
            }t=${Date.now()}`),
          250
        );
        setTimeout(() => (iframe.src = ""), 500);
      };

      const buttons = document.querySelectorAll(".show-publuu-viewer");
      buttons.forEach((button) => {
        button.addEventListener("click", function (event) {
          event.preventDefault();

          const url = this.getAttribute("href");
          if (
            typeof window.orientation !== "undefined" ||
            navigator.userAgent.indexOf("IEMobile") !== -1
          ) {
            window.open(url, "_blank");
          } else {
            showPopup(url);
          }
        });
      });
    };

    // Initialize the viewer
    initPubluuViewer();
  }, []);

  const documents = [
    {
      link: "https://online.publuu.com/631991/1649960/page/1?cover",
      img: IMAGE_URL + "nov2024.webp",
    },
    {
      link: "https://online.publuu.com/631991/1409603/page/1?cover",
      img: IMAGE_URL + "the-voice.webp",
    },
    {
      link: "https://online.publuu.com/631991/1413450/page/1?cover",
      img: IMAGE_URL + "wisdom.webp",
    },
    {
      link: "https://online.publuu.com/631991/1413467/page/1?cover",
      img: IMAGE_URL + "calendar.webp",
    },
    {
      link: "https://online.publuu.com/631991/1413465/page/1?cover",
      img: IMAGE_URL + "brochure.webp",
    },
    {
      link: "https://online.publuu.com/631991/1421012/page/1?cover",
      img: IMAGE_URL + "tattoo.webp",
    },
    {
      link: "https://publuu.com/flip-book/631991/1649960/page/1?cover",
      img: IMAGE_URL + "the-voice2.webp",
    },
  ];

  const bannerText =
    "Our Publications give students a real taste of the professional creative world";

  return (
    <>
      <Header
        title={"Publications"}
        subtitle={bannerText}
        headerImg={IMAGE_URL + "publications.webp"}
        headerImgMobile={IMAGE_URL + "publications-mobile.webp"}
      />

      <div>
        <p className="mx-auto w-[60%] px-0 py-12 font-['PF_din_Display100'] text-[27px] leading-[35px] font-extralight tracking-[0.03em] text-black max-[1551px]:p-8 max-[1551px]:text-[24px] max-[769px]:w-full max-[769px]:text-[15px] max-[769px]:leading-[20px]">
          At Tulas International School, publishing is where student creativity finds its voice. Our Editorial Board gives students hands-on experience in writing, editing, design, and print production. They work as a team. They meet deadlines. They take an idea and turn it into something worth reading.
          <br />
          <br />
          We publish three ways — <strong className="font-black">The Voice</strong>, our monthly newsletter, <strong className="font-black">Tattoo</strong>, our annual yearbook, and term-wise department magazines across subject areas. Each one is entirely student-driven.
          <br />
          <br />
          The process teaches more than writing. Students learn how stories get selected, how layouts come together, and how to give and take feedback. These are real skills — the kind that build careers in journalism, media, communications, and design.
          <br />
          <br />
          Every edition is a reflection of our students' hard work. Browse through them below .
        </p>
      </div>

      <div className="mx-auto mt-8 mb-12 grid w-[80%] grid-cols-[repeat(3,minmax(250px,1fr))] justify-center gap-x-[10%] max-[769px]:block">
        {documents.map((document, index) => (
          <div key={index} className="mb-12 w-full text-center">
            <Image src={document.img} alt="" className="mx-auto h-auto w-[70%] border-3 border-[#b90124]" />

            <a href={document.link}>
              <button className="relative z-9 mx-auto -mt-8 flex w-fit cursor-pointer items-center justify-center gap-[10px] rounded-[29px] border-none bg-[#b90124] px-5 py-2.5 font-['PF_din_Display'] text-[20px] leading-[normal] font-medium not-italic text-white max-[769px]:px-[15px] max-[769px]:py-[6px] max-[769px]:text-[15px]">
                <Download sx={{ width: "auto", "@media (max-width: 767px)": { width: "18%" } }} />
                View PDF
              </button>
            </a>
          </div>
        ))}
      </div>
    </>
  );
}
