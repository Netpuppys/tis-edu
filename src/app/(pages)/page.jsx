import HomePage from "@/components/pages/home/HomePage";
import { JsonLd } from "@/lib/seo";
import { HOME_SCHEMA, HOME_VIDEO_SCHEMA } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/config";

// The homepage keeps the root layout's Open Graph / Twitter tags (written for it).
export const metadata = {
  // "absolute" keeps the homepage title exactly as-is (the layout template
  // "%s | Tulas International School" would otherwise be appended).
  title: { absolute: "Best Boarding School in Dehradun | CBSE Co Ed School India" },
  description:
    "Discover one of the best CBSE boarding schools in Dehradun, offering co-ed and day boarding education with modern learning, sports and holistic development. Contact now for the top boarding school in Dehradun",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  verification: {
    google: "45l-c_yntJwqdKfX55egBlZhXwd2-u6Cz8sVHUWOvDM",
  },
};

export default function Home() {
  return (
    <>
      {/* Page-level JSON-LD: Google reads it anywhere in the HTML. */}
      <JsonLd data={HOME_SCHEMA} />
      <HomePage />
      <JsonLd data={HOME_VIDEO_SCHEMA} />
    </>
  );
}
