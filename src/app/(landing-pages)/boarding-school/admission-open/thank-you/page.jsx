import { pageMetadata } from "@/lib/seo";
import LandingThankYou from "@/components/pages/boarding-school/LandingThankYou";

export const metadata = pageMetadata({
  title: "Thank You",
  description:
    "Thank you for your admissions enquiry to Tulas International School, Dehradun.",
  path: "/boarding-school/admission-open/thank-you/",
  robots: { index: false, follow: true },
});

export default function Page() {
  return <LandingThankYou />;
}
