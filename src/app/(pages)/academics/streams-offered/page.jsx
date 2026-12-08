import { pageMetadata } from "@/lib/seo";
import StreamsOfferedClient from "./StreamsOfferedClient";

export const metadata = pageMetadata({
  title: "Streams Offered - Science, Commerce & Humanities",
  description:
    "Discover the academic streams offered at Tulas International School, Dehradun, including Science, Commerce and Humanities for Class 11 and 12 students.",
  path: "/academics/streams-offered/",
});

export default function StreamsOfferedPage() {
  return <StreamsOfferedClient />;
}
