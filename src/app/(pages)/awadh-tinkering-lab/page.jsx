import { pageMetadata } from "@/lib/seo";
import AwadhClient from "./AwadhClient";

export const metadata = pageMetadata({
  title: "Awadh Tinkering Lab (ATL)",
  description:
    "Explore the AWaDH Tinkering Laboratory at Tulas International School, Dehradun, established with IIT Ropar to nurture innovation, STEM skills and creativity.",
  path: "/awadh-tinkering-lab/",
});

export default function AwadhTinkeringLabPage() {
  return <AwadhClient />;
}
