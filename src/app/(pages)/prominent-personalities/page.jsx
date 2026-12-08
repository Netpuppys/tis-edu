import { pageMetadata } from "@/lib/seo";
import ProminentClient from "./ProminentClient";

export const metadata = pageMetadata({
  title: "Prominent Personalities",
  description:
    "Meet the prominent personalities, alumni and dignitaries associated with Tulas International School, a CBSE boarding school in Dehradun.",
  path: "/prominent-personalities/",
});

export default function ProminentPersonalitiesPage() {
  return <ProminentClient />;
}
