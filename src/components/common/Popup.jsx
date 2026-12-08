'use client';

import { useEffect } from "react";
import ReactDOM from "react-dom";
import { IoMdCloseCircleOutline } from "react-icons/io";

// Modal dialog (from tulas_rev). Rendered into <body> through a portal and
// locks page scrolling while open. z-99999 matches the site's enquiry popup
// so it opens above the fixed TIS navbar.
export default function GlobalPopup({
  OpenPopup,
  CloseBtn,
  children,
  className,
}) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (OpenPopup) {
      const scrollY = window.scrollY;
      const scrollBarWidth =
        window.innerWidth - document.documentElement.clientWidth;

      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
      document.body.style.paddingRight = `${scrollBarWidth}px`;

      return () => {
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.left = "";
        document.body.style.right = "";
        document.body.style.width = "";
        document.body.style.paddingRight = "";
        window.scrollTo(0, scrollY);
      };
    }
  }, [OpenPopup]);

  if (!OpenPopup) return null;

  return ReactDOM.createPortal(
    <div
      className={`fixed w-full inset-0 z-99999 flex items-center justify-center bg-black/30 backdrop-blur-sm`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className={`relative m-4 bg-white p-4 md:p-6 rounded-xl md:min-w-md max-w-xl max-h-[90vh] overflow-y-auto ${className}`}>
        <IoMdCloseCircleOutline
          onClick={() => CloseBtn(false)}
          className="cursor-pointer absolute top-2 right-2 sm:top-2 sm:right-2 p-0.5 text-3xl hover:text-red-500 transition-colors z-10"
          aria-label="Close popup"
        />
        {children}
      </div>
    </div>,
    document.body
  );
}