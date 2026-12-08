import { pageMetadata } from "@/lib/seo";
import Landing from "@/components/pages/boarding-school/AdmissionOpenPage";

export const metadata = pageMetadata({
  title: "Admissions Open",
  description:
    "Admissions are now open at Tulas International School, a CBSE co-ed boarding school in Dehradun for Classes 4 to 12. Apply now for 2026-27.",
  path: "/boarding-school/admission-open/",
});

export default function LandingPage() {
  return <Landing />;
}
