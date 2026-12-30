import { pageMetadata } from "@/lib/seo";
import VisionMissionClient from "./VisionMissionClient";

export const metadata = pageMetadata({
  title: "Vision & Mission",
  description:
    "Discover the vision and mission of Tulas International School, a CBSE co-ed boarding school in Dehradun committed to holistic, future-ready education.",
  path: "/about-tis/vision-mission/",
});

export default function MissionPage() {
  return <VisionMissionClient />;
}
