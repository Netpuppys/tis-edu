import { pageMetadata } from "@/lib/seo";
import ThankYouPage from "@/components/common/ThankYou";

export const metadata = pageMetadata({
  title: "Thank You",
  description:
    "Thank you for your admission enquiry to Tulas International School, Dehradun. Our admissions team will be in touch shortly.",
  path: "/admission-thank-you/",
  robots: { index: false, follow: true },
});

export default function CareersPage() {
  return <ThankYouPage />;
}
