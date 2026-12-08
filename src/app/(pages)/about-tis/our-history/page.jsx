import { pageMetadata } from "@/lib/seo";
import OurHistoryClient from "./OurHistoryClient";

export const metadata = pageMetadata({
  title: "Our History",
  description:
    "Discover the history and founding story of Tulas International School, a CBSE boarding school in Dehradun established to deliver world-class residential education.",
  path: "/about-tis/our-history/",
});

export default function OurHistoryPage() {
  return <OurHistoryClient />;
}
