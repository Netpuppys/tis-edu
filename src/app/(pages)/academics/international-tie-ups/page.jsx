import { pageMetadata } from "@/lib/seo";
import InternationalTieUpsClient from "./InternationalTieUpsClient";

export const metadata = pageMetadata({
  title: "International Tie-Ups & Collaborations",
  description:
    "Learn about Tulas International School's global partnerships and international tie-ups that give Dehradun boarding school students exposure beyond the classroom.",
  path: "/academics/international-tie-ups/",
});

export default function InternationalTieUpsPage() {
  return <InternationalTieUpsClient />;
}
