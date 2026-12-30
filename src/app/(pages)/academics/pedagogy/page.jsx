import { pageMetadata } from "@/lib/seo";
import PedagogyClient from "./PedagogyClient";

export const metadata = pageMetadata({
  title: "CBSE Curriculum & Teaching Pedagogy",
  description:
    "Learn about the modern teaching pedagogy and CBSE curriculum approach at Tulas International School, a top boarding school in Dehradun focused on holistic learning.",
  path: "/academics/pedagogy/",
});

export default function PedagogyPage() {
  return <PedagogyClient />;
}
