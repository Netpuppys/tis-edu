import { pageMetadata } from "@/lib/seo";
import DisclaimerClient from "./DisclaimerClient";

export const metadata = pageMetadata({
  title: "Disclaimer",
  description:
    "Read the official disclaimer for Tulas International School's website, Dehradun, covering the use of content, images and information published online.",
  path: "/disclaimer/",
});

export default function PrivacyPage() {
  return <DisclaimerClient/>;
}
