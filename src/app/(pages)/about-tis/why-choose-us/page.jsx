import { pageMetadata } from "@/lib/seo";
import WhyTisClient from "./WhyTisClient";

export const metadata = pageMetadata({
  title: "Why Choose TIS",
  description:
    "Discover why Tulas International School is one of the best CBSE co-ed boarding schools in Dehradun, offering modern facilities and holistic education.",
  path: "/about-tis/why-choose-us/",
});

export default function WhyTisPage() {
  return <WhyTisClient />;
}
