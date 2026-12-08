import { EXTERNAL_LINKS } from "@/lib/config";

// Main menu — used by the desktop dropdown navbar and the full-screen menu.
export const NAV_MENU = [
  {
    title: "About TIS",
    nestedLinks: [
      { title: "Our History", linkTo: "/about-tis/our-history/" },
      { title: "Why Choose Us?", linkTo: "/about-tis/why-choose-us/" },
      { title: "Vision & Mission", linkTo: "/about-tis/vision-mission/" },
      { title: "Awards & Achievements", linkTo: "/about-tis/awards-achievements/" },
      { title: "Headmaster's Profile", linkTo: "/about-tis/principal-message/" },
      { title: "Our Management", linkTo: "/about-tis/about-management/" },
      { title: "Virtual Tour", linkTo: "/virtual-tour/" },
    ],
  },
  {
    title: "Academics",
    nestedLinks: [
      { title: "Pedagogy", linkTo: "/academics/pedagogy/" },
      { title: "Curriculum", linkTo: "/academics/affilation" },
      { title: "Streams Offered", linkTo: "/academics/streams-offered/" },
      { title: "International Tie-Ups", linkTo: "/academics/international-tie-ups/" },
      { title: "Publications", linkTo: "/academics/publications/" },
      { title: "Digital Workstations", linkTo: "/digital-workstations" },
      { title: "Awadh Tinkering Lab", linkTo: "/awadh-tinkering-lab" },
    ],
  },
  {
    title: "Boarding Life",
    nestedLinks: [
      { title: "Pastoral Care", linkTo: "/boarding-life/pastoral-care/" },
      { title: "Food & Nutrition", linkTo: "/boarding-life/food-and-nutrition/" },
      { title: "Facilities", linkTo: "/boarding-life/facilities/" },
      { title: "Infirmary & Medical Facilities", linkTo: "/boarding-life/infirmary-and-medical-facilities/" },
      { title: "Our House System", linkTo: "/boarding-life/our-house-system/" },
      { title: "Teachers Profile", linkTo: "/teachers-profile" },
    ],
  },
  {
    title: "Beyond Academics",
    nestedLinks: [
      { title: "Sports", linkTo: "/beyond-academics/sports/" },
      { title: "Beyond The Curriculum", linkTo: "/beyond-academics/music" },
      { title: "Clubs & Societies", linkTo: "/beyond-academics/clubs-and-societies/" },
      { title: "Celebrations", linkTo: "/events/celebrations/" },
      { title: "Mentor & Mentee System", linkTo: "/mentor-mentee" },
      { title: "Career Counselling", linkTo: "/academics/career-counselling/" },
      { title: "Raasta Students Counselling", linkTo: "/academics/raasta-students-counselling/" },
    ],
  },
  {
    title: "Events",
    nestedLinks: [
      { title: "Sports Day", linkTo: "/events/sports-day/" },
      { title: "38th National Games", linkTo: "/events/national-games/" },
      { title: "Founders Day", linkTo: "/events/founders-day/" },
      { title: "Confluence", linkTo: "/events/confluence/" },
      { title: "Prominent Personalities", linkTo: "/prominent-personalities/" },
      { title: "Sports Achievements", linkTo: "/events/sports-achievements/" },
    ],
  },
  {
    title: "Admission",
    nestedLinks: [
      { title: "Admission Procedure", linkTo: "/admission-procedure/" },
      { title: "Pay Fee Online", linkTo: "/pay" },
      { title: "Fee Structure", linkTo: "/admission-procedure/fee-structure/" },
      { title: "Scholarship Programs", linkTo: "/admission-procedure/scholarship-programmes/" },
      { title: "Withdrawal Policy", linkTo: "/admission-procedure/withdrawal-policy/" },
    ],
  },
  {
    title: "Mandatory Disclosure",
    nestedLinks: [{ title: "Mandatory Disclosure", linkTo: "/cbse-documents/" }],
  },
  {
    title: "Alumni Network",
    nestedLinks: [{ title: "Alumni Network", linkTo: EXTERNAL_LINKS.alumni }],
  },
  {
    title: "Quick Links",
    nestedLinks: [
      { title: "Blogs", linkTo: "/blog" },
      { title: "Contact Us", linkTo: "/contact-us/" },
      { title: "Newsletter", linkTo: "/newsletter/" },
      { title: "Careers", linkTo: "/careers/" },
      { title: "Transfer Certificate", linkTo: "/transfer-certificate" },
      { title: "Parent Testimonial", linkTo: "/parent-testimonial" },
    ],
  },
];

// Promo cards in the full-screen menu.
const NAV_MENU_IMG = "/common/nav-menu/";
export const NAV_MENU_PROMOS = [
  { image: NAV_MENU_IMG + "header-admissions1.webp", path: "/about-tis/why-choose-us/", title: "Explore our vibrant campus life." },
  { image: NAV_MENU_IMG + "header-admissions2.webp", path: "/academics/streams-offered", title: "Discover our comprehensive academic programs." },
  { image: NAV_MENU_IMG + "header-admissions3.webp", path: "/boarding-life/facilities", title: "Learn about our state-of-the-art boarding facilities." },
  { image: NAV_MENU_IMG + "header-admissions4.webp", path: "/beyond-academics/clubs-and-societies", title: "Join us in celebrating diverse cultural events." },
];

// Footer "Our Campus" links. PDFs open in a new tab.
export const FOOTER_LINKS = [
  { linkName: "FAQ", linkTo: "/faq/" },
  { linkName: "Calendar", linkTo: "/MandatoryPDF/TIS_CALENDAR_2024__PDF.pdf" },
  { linkName: "Brochure", linkTo: "/MandatoryPDF/TIS_BROCHURE.pdf" },
  { linkName: "Privacy Policy", linkTo: "/privacy-policy/" },
  { linkName: "Terms & Conditions", linkTo: "/terms-conditions/" },
  { linkName: "Disclaimer", linkTo: "/disclaimer/" },
  { linkName: "Disciplinary Policy", linkTo: "/MandatoryPDF/DisciplinaryPolicy.pdf" },
  { linkName: "Mobile Phone Policy", linkTo: "/MandatoryPDF/MobilePhonePolicy.pdf" },
  { linkName: "Child Welfare & Safety Policy", linkTo: "/MandatoryPDF/childWelfarePolicy.pdf" },
];

export const isPdfLink = (url) => url.endsWith(".pdf");
