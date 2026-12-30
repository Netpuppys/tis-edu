/**
 * Site-wide constants. Change a phone number, URL or social link here and
 * every component that shows it picks it up.
 */

// Public origin of the live site — canonical URLs and JSON-LD are built from it.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://tis.edu.in").replace(/\/+$/, "");
export const SITE_NAME = "Tulas International School";

// Blog posts come from this API. Production sets NEXT_PUBLIC_BLOG_API_URL in
// Vercel; the default is the same CMS, so local dev and preview deployments
// show real posts. (The old https://blog.tis.edu.in/api/v1 no longer works.)
// It is read at build time, so rebuild/redeploy after changing it.
export const BLOG_API_URL = (process.env.NEXT_PUBLIC_BLOG_API_URL || "https://cms.tis.edu.in/api/v1").replace(/\/+$/, "");

export const CONTACT = {
  admissionPhone: "+91-9837983791",
  landlines: ["0135-2699444", "0135-2699666"],
  email: "info@tis.edu.in",
  whatsappUrl: "https://api.whatsapp.com/send?phone=919258159249",
  mapUrl:
    "https://www.google.com/maps/place/Tula's+International+School+-+Best+Boarding+School+in+Dehradun+(Uttarakhand)/@30.3430336,77.8865903,17z/data=!3m1!4b1!4m6!3m5!1s0x390f2a8f6621db6d:0xb5df8a7bd77caf7d!8m2!3d30.3430336!4d77.8891652!16s%2Fm%2F0121_pmh?entry=ttu",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Dhoolkot%2C%20P.O%20-%20Selaqui%2C%20Chakrata%20Road%20Dehradun%2C%20Uttarakhand%20India%3A%20Dhoolkot%2C%20P.O%20-%20Selaqui%2C%20Chakrata%20Road%3B%20Dehradun%2C%20Uttarakhand%3B%20India&amp;t=m&amp;z=10&amp;output=embed&amp;iwloc=near",
};

export const EXTERNAL_LINKS = {
  admissionPortal: "https://admission.tis.edu.in",
  fedena: "https://tis.fedena.com/",
  virtualTour: "https://tis.edu.in/virtual-tour/",
  alumni: "https://alumni.tis.edu.in/",
  agency: "https://netpuppys.com",
};

const SOCIAL_ICON = "/common/social/";

// `label` is the visible text in the mobile footer.
export const SOCIAL_LINKS = {
  facebook: {
    label: "facebook",
    href: "https://www.facebook.com/tulasinternationalschool/",
    icon: SOCIAL_ICON + "facebook.svg",
  },
  instagram: {
    label: "instagram",
    href: "https://www.instagram.com/tulasinternationalschool/?hl=en",
    icon: SOCIAL_ICON + "instagram.svg",
  },
  twitter: {
    label: "X/Twitter",
    href: "https://twitter.com/tulas_intschool?lang=en",
    icon: SOCIAL_ICON + "twitter.svg",
  },
  youtube: {
    label: "Youtube",
    href: "https://www.youtube.com/channel/UC-eRtybnv3GvfvcWxQq93zw",
    icon: SOCIAL_ICON + "youtube.svg",
  },
  linkedin: {
    label: "Linkedin",
    href: "https://www.linkedin.com/school/tulas-international-school/?originalSubdomain=in",
    icon: SOCIAL_ICON + "linkedin.svg",
  },
};

// Leads (ExtraaEdge CRM) and mobile OTP verification.
export const LEAD_API = {
  saveRequestUrl: "https://thirdpartyapi.extraaedge.com/api/SaveRequest",
  otpBaseUrl: "https://otp.tulas.edu.in",
};
