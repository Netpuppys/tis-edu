import { pageMetadata } from "@/lib/seo";
import WebinarPage from "@/components/pages/boarding-school/webinar/WebinarPage";

export const metadata = pageMetadata({
  title: "Boarding School Webinar",
  description:
    "Join Tulas International School's admissions webinar to learn about boarding life, academics and the CBSE curriculum in Dehradun, Uttarakhand.",
  path: "/boarding-school/webinar-new/",
});

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Boarding School Webinar - Tulas International School</h1>
      <WebinarPage slug="webinar-new" />
    </>
  );
}
