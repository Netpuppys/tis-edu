"use client";
import { useState } from "react";
import Image from "@/components/common/Image";
import { Bell, Calendar, Clock, Hourglass, MonitorStop, Play, Video } from "lucide-react";
import WebinarForm from "@/components/forms/WebinarForm";
import { useWebinar } from "./WebinarContext";

export default function Banner() {
  const { banner, form } = useWebinar();

  const [play, setPlay] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false); // <-- new state for popup

  return (
    <>
      <div className="w-full bg-[#b90124] py-3 px-6 lg:px-20">
        <h3 className="text-md md:text-xl text-white text-center font-semibold flex md:items-center justify-center gap-3">
          <Bell className="text-[#ffff] w-7 h-7" />
          {banner.announcement}
        </h3>
      </div>

      <section className="w-full bg-white py-6 px-6 lg:px-20">
        <div className="w-full px-3 md:px-6 h-full">
          <p className="w-full text-center font-[Mirador800] text-[#b90124] text-[clamp(14px,5vw,60px)] md:text-[clamp(18px,3vw,48px)]">
            {banner.heading}
          </p>
          <div className="h-[4px] bg-[#b90124] rounded-full my-2 mx-auto" style={{ width: "40%" }}></div>

          <p style={{ fontWeight: '800' }} className="w-full text-center text-[clamp(10px,3vw,100px)] md:text-[clamp(10px,1.5vw,100px)] px-12">
            {banner.title}
          </p>
        </div>

        {/* Main Content */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ---- VIDEO HERE ---- */}
          <div className="relative w-full max-w-3xl mx-auto">
            {!play ? (
              <div className="relative cursor-pointer group" onClick={() => setPlay(true)}>
                <Image
                  src={banner.thumbnail}
                  width={1200}
                  height={700}
                  alt="Webinar Preview"
                  className="rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition">
                    <Play size={40} className="text-[#b90124] ml-1" />
                  </div>
                </div>
              </div>
            ) : (
              <video controls autoPlay className="w-full rounded-xl shadow-lg">
                <source src={banner.video} type="video/mp4" />
              </video>
            )}
          </div>

          {/* Details Section */}
          <div className="siblings:mt-6 siblings:mb-0">
            <h3 className="text-3xl text-center font-semibold flex items-center justify-center gap-3">
              <MonitorStop className="text-[#b90124] w-8 h-8" />
              Webinar Details
            </h3>

            <div className="h-[2px] bg-[#b90124] rounded-full mx-auto" style={{ width: "40%", marginTop: '-1px' }}></div>

            <div className="grid grid-cols-2 gap-5 md:gap-6 text-lg">
              <DetailCard icon={<Calendar />} label="Date" value={banner.details.date} />
              <DetailCard icon={<Clock />} label="Time" value={banner.details.time} />
              <DetailCard icon={<Video />} label="Platform" value={banner.details.platform} />
              <DetailCard icon={<Hourglass />} label="Duration" value={banner.details.duration} />
            </div>

            {/* New Button to Open Popup */}
            <button
              onClick={() => setPopupOpen(true)}
              className="w-full bg-[#b90124] text-white font-semibold py-4 rounded-md hover:bg-[#b90124] transition text-xl mt-4"
            >
              {banner.registerLabel}
            </button>

            {/* Popup Modal */}
            {popupOpen && (
              <div
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                onClick={() => setPopupOpen(false)}
              >
                <div
                  className="bg-white md:bg-white/70 pt-14 shadow-2xl rounded-2xl pointer-events-auto relative max-w-2xl w-full"
                  onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
                >
                  <button
                    className="absolute top-3 right-3 text-gray-700 font-bold text-2xl"
                    onClick={() => setPopupOpen(false)}
                  >
                    &times;
                  </button>

                  <WebinarForm form={form} />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function DetailCard({ icon, label, value }) {
  return (
    <div className="flex gap-4 items-center">
      <div className="w-14 h-14 bg-[#b90124] text-white flex items-center justify-center rounded">
        {icon}
      </div>
      <div>
        <p className="font-medium text-gray-500">{label}:</p>
        <p className="font-medium font-sans text-sm md:text-lg">{value}</p>
      </div>
    </div>
  );
}
