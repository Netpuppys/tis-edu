// Content for each webinar landing page (/boarding-school/<slug>/).
// To run a new webinar, add an entry here and a route folder with page.jsx +
// thank-you/page.jsx that render <WebinarPage slug="..." /> / the thank-you page.

const ZOOM_REGISTRATION_URL = "https://us06web.zoom.us/webinar/register/WN_reHzH0eGRTW52N_wCUilAQ#/registration";

export const WEBINARS = {
  webinar: {
    // CTAs open this URL in a new tab. `null` -> CTAs scroll back to the form at the top.
    registerUrl: ZOOM_REGISTRATION_URL,
    banner: {
      announcement: "Mark Your Calenders! Join Us on 14 DEC 2025, at 11:00 AM for an Exclusive Free Webinar!",
      heading: "The Painful Truth : Why Most Parent are Failing To Choose The Right Boarding School ?",
      title:
        "Join The Free Live Webinar: To Stop The Confusion And Secure Your Child's Future by Clearing Your Doubts..",
      thumbnail: "/pages/boarding-school/webinar/webinar-thumbnail.webp",
      video: "https://assets.tulas.edu.in/tis/webinar-video-compressed.mp4",
      details: { date: "14th Dec 2025", time: "11:00 AM IST", platform: "Zoom", duration: "45 Minutes" },
      registerLabel: "Register for FREE Webinar",
    },
    form: {
      campaign: "Zoom Webinar",
      thankYouPath: "/boarding-school/webinar/thank-you",
      slots: ["14th 11 AM", "21st 11 AM", "Other"],
    },
    imageBanner: null,
    speakerImage: "/pages/boarding-school/webinar/nikhil-sir-image.webp",
    isThisYouOffset: "-35px",
    parentingBanner: "/pages/boarding-school/webinar/banner.webp",
  },

  "webinar-new": {
    registerUrl: null,
    banner: {
      announcement: "Mark Your Calenders! Join Us on 11th & 18th JAN 2026, at 6:00 PM for an Exclusive Webinar!",
      heading: "Career Discovery & Self-Awareness",
      title: "The First Step Towards Choosing The Right Career For Your Child",
      thumbnail: "/pages/boarding-school/webinar-new/webinarnew-thumbnail.webp",
      video: "https://assets.tulas.edu.in/tis/webinarnewvideo.mp4",
      details: { date: "11th & 18th Jan 2026", time: "6:00 - 7:00 PM IST", platform: "Google Meet", duration: "1 Hour" },
      registerLabel: "Register For Webinar",
    },
    form: {
      campaign: "Webinar",
      thankYouPath: "/boarding-school/webinar-new/thank-you",
      slots: ["11th Jan", "18th Jan"],
    },
    imageBanner: {
      desktop: "/pages/boarding-school/webinar-new/webinar-banner.webp",
      mobile: "/pages/boarding-school/webinar-new/webinar-banner-mobile.webp",
    },
    speakerImage: null, // speaker section hidden for this webinar
    isThisYouOffset: "-48px",
    parentingBanner: "/pages/boarding-school/webinar-new/bannernew.webp",
  },
};
