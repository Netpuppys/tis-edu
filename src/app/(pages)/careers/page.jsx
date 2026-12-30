import { pageMetadata } from "@/lib/seo";
import CareersClient from "./CareersClient";

export const metadata = pageMetadata({
  title: "Careers at TIS",
  description:
    "Explore current teaching and non-teaching job openings at Tulas International School, a leading CBSE boarding school in Dehradun.",
  path: "/careers/",
});

export default function CareersPage() {
  return <CareersClient />;
}
