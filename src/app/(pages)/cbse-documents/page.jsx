import { pageMetadata } from "@/lib/seo";
import MandatoryDisclosureClient from "./MandatoryDisclosureClient";

export const metadata = pageMetadata({
  title: "CBSE Mandatory Disclosure",
  description:
    "View the CBSE mandatory disclosure documents and compliance information for Tulas International School, Dehradun.",
  path: "/cbse-documents/",
});

export default function MandatoryDisclosurePage() {
  return <MandatoryDisclosureClient />;
}
