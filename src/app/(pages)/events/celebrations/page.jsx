import { pageMetadata } from "@/lib/seo";
import CelebrationsClient from "./CelebrationsClient";

export const metadata = pageMetadata({
  title: "Events & Celebrations",
  description:
    "Explore festivals, celebrations and cultural events at Tulas International School, a boarding school in Dehradun that nurtures community and tradition.",
  path: "/events/celebrations/",
});

export default function EventsPage() {
  return <CelebrationsClient />;
}
