import { pageMetadata } from "@/lib/seo";
import FaqClient from "./FaqClient";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions (FAQs)",
  description:
    "Find answers to common questions about admissions, boarding life, fees and academics at Tulas International School, a CBSE boarding school in Dehradun.",
  path: "/faq/",
});

export default function FAQPage() {
  return <FaqClient />;
}
