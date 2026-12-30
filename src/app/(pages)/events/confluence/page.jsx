import { pageMetadata } from "@/lib/seo";
import ConfluenceClient from "./ConfluenceClient";

export const metadata = pageMetadata({
  title: "Event Confluence",
  description:
    "Explore Confluence, the annual inter-school event hosted by Tulas International School, Dehradun, celebrating talent, culture and sportsmanship.",
  path: "/events/confluence/",
});

export default function EventConfluencePage() {
  return <ConfluenceClient />;
}
