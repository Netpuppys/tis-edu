import { pageMetadata } from "@/lib/seo";
import LandingThankYou from "@/components/pages/boarding-school/LandingThankYou";

export const metadata = pageMetadata({
  title: "Thank You",
  description:
    "Thank you for registering for Tulas International School's webinar, Dehradun.",
  path: "/boarding-school/webinar-new/thank-you/",
  robots: { index: false, follow: true },
});

export default function Page() {
  return <LandingThankYou />;
}
