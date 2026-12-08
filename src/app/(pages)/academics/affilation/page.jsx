import { pageMetadata } from "@/lib/seo";
import CurriculumClient from "./CurriculumClient";

export const metadata = pageMetadata({
  title: "CBSE Affiliation & Curriculum",
  description:
    "Tulas International School is a CBSE-affiliated boarding school in Dehradun offering a structured curriculum from Class 4 to 12 for holistic academic growth.",
  path: "/academics/affilation/",
});

export default function AffilationPage() {
  return <CurriculumClient />;
}
