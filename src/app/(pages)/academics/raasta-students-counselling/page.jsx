import { pageMetadata } from "@/lib/seo";
import RaastaClient from "./RaastaClient";

export const metadata = pageMetadata({
  title: "Raasta Students Counselling",
  description:
    "Discover the Raasta Students Counselling programme at Tulas International School, Dehradun, empowering students with life skills and career guidance.",
  path: "/academics/raasta-students-counselling/",
});

export default function RaastaPage() {
  return <RaastaClient />;
}
