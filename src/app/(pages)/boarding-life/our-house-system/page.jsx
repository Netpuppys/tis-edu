import { pageMetadata } from "@/lib/seo";
import OurHouseSystemClient from "./OurHouseSystemClient";

export const metadata = pageMetadata({
  title: "Our House System",
  description:
    "Learn about the residential house system at Tulas International School, Dehradun, that builds community and leadership among boarding students.",
  path: "/boarding-life/our-house-system/",
});

export default function OurHouseSystemPage() {
  return <OurHouseSystemClient />;
}
