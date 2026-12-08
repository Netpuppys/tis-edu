import { pageMetadata } from "@/lib/seo";
import OurManagementClient from "./OurManagementClient";

export const metadata = pageMetadata({
  title: "Our Management",
  description:
    "Meet the management team behind Tulas International School, a CBSE co-ed boarding school in Dehradun committed to holistic student development.",
  path: "/about-tis/about-management/",
});

export default function AboutManagementPage() {
  return <OurManagementClient />;
}
