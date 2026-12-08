import { pageMetadata } from "@/lib/seo";
import TuitionAndFinanceClient from "./TuitionAndFinanceClient";

export const metadata = pageMetadata({
  title: "Scholarship Programmes",
  description:
    "Learn about scholarship and financial aid programmes available for students at Tulas International School, a CBSE boarding school in Dehradun.",
  path: "/admission-procedure/scholarship-programmes/",
});

export default function ScholarshipPage() {
  return <TuitionAndFinanceClient />;
}
