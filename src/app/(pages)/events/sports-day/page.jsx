import { pageMetadata } from "@/lib/seo";
import SportsDayClient from "./SportsDayClient";

export const metadata = pageMetadata({
  title: "Annual Sports Day",
  description:
    "Relive the Annual Sports Day celebrations at Tulas International School, Dehradun, showcasing student athleticism, teamwork and sportsmanship.",
  path: "/events/sports-day/",
});

export default function SportsDayPage() {
  return <SportsDayClient />;
}
