import { pageMetadata } from "@/lib/seo";
import PublicationsClient from "./PublicationsClient";

export const metadata = pageMetadata({
  title: "School Publications & Magazines",
  description:
    "Explore student publications, magazines and creative writing from Tulas International School, a CBSE boarding school in Dehradun.",
  path: "/academics/publications/",
});

export default function PublicationPage() {
  return <PublicationsClient />;
}
