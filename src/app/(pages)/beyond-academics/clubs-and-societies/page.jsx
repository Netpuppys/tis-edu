import { pageMetadata } from "@/lib/seo";
import ClubsAndSocietiesClient from "./ClubsAndSocietiesClient";

export const metadata = pageMetadata({
  title: "Clubs & Societies",
  description:
    "Explore the student clubs and societies at Tulas International School, Dehradun that encourage leadership, creativity and teamwork beyond academics.",
  path: "/beyond-academics/clubs-and-societies/",
});

export default function ClubAndSocietiesPage() {
  return <ClubsAndSocietiesClient />;
}
