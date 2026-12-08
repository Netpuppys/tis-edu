import { pageMetadata } from "@/lib/seo";
import ContactUsClient from "./ContactUsClient";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Tulas International School, Dehradun for admissions enquiries, campus visits and general information.",
  path: "/contact-us/",
});

export default function ContactUsPage() {
  return <ContactUsClient />;
}
