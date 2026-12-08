import { SITE_NAME, SITE_URL } from "@/lib/config";

export const DEFAULT_OG_IMAGE = {
  url: "/images/tis-campus-og.jpg",
  width: 1200,
  height: 630,
  alt: "Tulas International School campus in Dehradun India",
};

/**
 * Metadata for a regular page.
 *
 *   export const metadata = pageMetadata({
 *     title: "Our History",
 *     description: "…",
 *     path: "/about-tis/our-history/",
 *   });
 *
 * - canonical, og:url and twitter tags all point at this page (child pages
 *   used to inherit the homepage's og:title / og:url from the root layout)
 * - `title` gets the "%s | Tulas International School" template from the
 *   root layout; pass `{ absolute: "…" }` to opt out
 * - any extra Next.js metadata fields (robots, verification, …) pass through
 */
export function pageMetadata({ title, description, path, image = DEFAULT_OG_IMAGE, ...rest }) {
  const url = `${SITE_URL}${path}`;
  const fullTitle = typeof title === "string" ? `${title} | ${SITE_NAME}` : title.absolute;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
    ...rest,
  };
}

/** Renders a JSON-LD <script>. Escapes "<" so content can't break out of the tag. */
export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
