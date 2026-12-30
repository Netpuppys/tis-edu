import { pageMetadata } from "@/lib/seo";
import PastoralCareClient from "./PastoralCareClient";

export const metadata = pageMetadata({
  title: "Pastoral Care",
  description:
    "Discover the pastoral care system at Tulas International School that supports the emotional wellbeing of boarding students in Dehradun.",
  path: "/boarding-life/pastoral-care/",
});

export default function PastoralCarePage() {
  return <PastoralCareClient />;
}
