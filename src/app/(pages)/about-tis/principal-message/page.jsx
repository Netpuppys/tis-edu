import { pageMetadata } from "@/lib/seo";
import HeadmasterClient from "./HeadmasterClient";

export const metadata = pageMetadata({
  title: "Principal's Message",
  description:
    "Read a welcome message from the Principal of Tulas International School, Dehradun, on the school's vision for holistic, modern education.",
  path: "/about-tis/principal-message/",
});

export default function PrincipalMessagePage() {
  return <HeadmasterClient />;
}
