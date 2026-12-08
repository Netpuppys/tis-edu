import { pageMetadata } from "@/lib/seo";
import AwardsAchievementsClient from "./AwardsAchievementsClient";

export const metadata = pageMetadata({
  title: "Awards & Achievements",
  description:
    "Explore the academic and co-curricular awards and achievements of Tulas International School, a top-ranked CBSE boarding school in Dehradun.",
  path: "/about-tis/awards-achievements/",
});

export default function AwardsAndArchievementsPage() {
  return <AwardsAchievementsClient />;
}
