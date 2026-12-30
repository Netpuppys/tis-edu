import { pageMetadata } from "@/lib/seo";
import NewsletterClient from "./NewsletterClient";

export const metadata = pageMetadata({
  title: "School Newsletter",
  description:
    "Read the latest newsletter from Tulas International School, Dehradun, featuring campus news, events and student achievements.",
  path: "/newsletter/",
});

export default function NewsletterPage() {
  return <NewsletterClient />;
}
