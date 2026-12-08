import { pageMetadata } from "@/lib/seo";
import SportsClient from "./SportsClient";

export const metadata = pageMetadata({
  title: "Sports at TIS",
  description:
    "Learn about the sports facilities and programmes at Tulas International School, a CBSE boarding school in Dehradun with a strong sporting culture.",
  path: "/beyond-academics/sports/",
});

export default function SportPage() {
  return <SportsClient />;
}
