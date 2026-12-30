"use client";

import { useEffect } from "react";

const CHATBOT_SRC = "https://extraaedgeresources.blob.core.windows.net/documents/tisd/Chatbot/js/chat.js";

/**
 * ExtraaEdge admissions chatbot ("Eva").
 *
 * chat.js starts itself from a window "load" listener. If the script arrives
 * after the page has already finished loading (fast or cached visits, or any
 * lazy loading strategy), that listener never fires and the bot never shows.
 * So while chat.js runs, a "load" listener it registers after the page has
 * loaded is called straight away instead. Other code is not affected.
 */
export default function Chatbot() {
  useEffect(() => {
    if (document.getElementById("extraaedge-chatbot")) return;

    const script = document.createElement("script");
    script.id = "extraaedge-chatbot";
    script.src = CHATBOT_SRC;
    script.async = true;

    const addEventListener = window.addEventListener;
    window.addEventListener = function (type, listener, options) {
      if (type === "load" && document.currentScript === script && document.readyState === "complete") {
        const event = new Event("load");
        setTimeout(() => (typeof listener === "function" ? listener.call(window, event) : listener.handleEvent(event)));
        return;
      }
      return addEventListener.call(this, type, listener, options);
    };
    script.onload = script.onerror = () => {
      window.addEventListener = addEventListener;
    };

    document.body.appendChild(script);
  }, []);

  return null;
}
