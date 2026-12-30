import { pageMetadata } from "@/lib/seo";
import FoundersDayClient from "./FoundersDayClient";

export const metadata = pageMetadata({
  title: "Founder's Day",
  description:
    "Celebrate Founder's Day at Tulas International School, Dehradun, honouring leadership, teamwork and the school's founding vision.",
  path: "/events/founders-day/",
});

export default function FoundersDayPage() {
  return <FoundersDayClient />;
}
