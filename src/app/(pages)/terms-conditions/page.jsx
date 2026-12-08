import { pageMetadata } from "@/lib/seo";
import TermsConditionsClient from "./TermsConditionsClient";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "Read the terms and conditions for using the Tulas International School website and services, Dehradun, Uttarakhand.",
  path: "/terms-conditions/",
});

export default function TermsConditionPage() {
  return <TermsConditionsClient />;
}
