import { pageMetadata } from "@/lib/seo";
import InfirmaryClient from "./InfirmaryClient";

export const metadata = pageMetadata({
  title: "Infirmary & Medical Facilities",
  description:
    "Learn about the on-campus infirmary and medical care facilities available for boarding students at Tulas International School, Dehradun.",
  path: "/boarding-life/infirmary-and-medical-facilities/",
});

export default function InfirmaryPage() {
  return <InfirmaryClient />;
}
