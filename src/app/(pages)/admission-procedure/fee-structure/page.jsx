import { pageMetadata } from "@/lib/seo";
import FeeStructureClient from "./FeeStructureClient";

export const metadata = pageMetadata({
  title: "Boarding School Fee Structure in Dehradun | TIS Admissions",
  description:
    "View the latest fee structure of a boarding school in Dehradun, TIS, a leading CBSE boarding school in Dehradun with transparent admission fees. Contact us now",
  path: "/admission-procedure/fee-structure/",
});

export default function FeeStructurePage() {
  return <FeeStructureClient />;
}
