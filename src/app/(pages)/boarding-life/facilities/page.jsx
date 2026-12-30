import { pageMetadata } from "@/lib/seo";
import FacilitiesClient from "./FacilitiesClient";

export const metadata = pageMetadata({
  title: "Boarding Facilities",
  description:
    "Explore the on-campus boarding facilities at Tulas International School, Dehradun, including residential accommodation, recreation and student amenities.",
  path: "/boarding-life/facilities/",
});

export default function FacilitiesPage() {
  return <FacilitiesClient />;
}
