import { pageMetadata } from "@/lib/seo";
import CareerCounsellingClient from "./CareerCounsellingClient";

export const metadata = pageMetadata({
  title: "Career Counselling Services",
  description:
    "Tulas International School offers dedicated career counselling to help boarding school students in Dehradun make informed choices about higher education and careers.",
  path: "/academics/career-counselling/",
});

export default function CareerCounsellingPage() {
  return <CareerCounsellingClient />;
}
