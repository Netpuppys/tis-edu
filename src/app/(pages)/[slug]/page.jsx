import { cache } from "react";
import { notFound } from "next/navigation";
import { BLOG_API_URL, SITE_NAME, SITE_URL } from "@/lib/config";
import { DEFAULT_OG_IMAGE, JsonLd } from "@/lib/seo";

// Blog posts live at the site root (/<slug>/), as on the old WordPress site.
// Pages are cached and refreshed in the background every 60s (ISR).
export const revalidate = 60;

/**
 * One request per render: generateMetadata and the page share the result.
 * Returns null when the post doesn't exist (-> real 404); throws when the
 * blog API itself fails, so a temporary outage serves the cached page /
 * a 500 instead of telling Google the post is gone.
 */
const getPost = cache(async (slug) => {
  const res = await fetch(`${BLOG_API_URL}/post/${encodeURIComponent(slug)}`, {
    next: { revalidate },
  });
  if (res.status === 404) return null;
  if (!res.ok)
    throw new Error(`Blog API responded ${res.status} for "${slug}"`);
  const { data } = await res.json();
  return data || null;
});

// Strip script tags and turn empty paragraphs into spacing.
const cleanContent = (content = "") =>
  content
    .replace(/<p><\/p>/g, "<br /><br />")
    .replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, "");

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getPost(slug);
  if (!blog)
    return { title: "Page Not Found", robots: { index: false, follow: true } };

  const url = `${SITE_URL}/${blog.slug}/`;
  const title = blog.meta_title || blog.title;
  const description = blog.meta_description || "";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_IN",
      images: blog.banner_img ? [blog.banner_img] : [DEFAULT_OG_IMAGE],
      publishedTime: blog.created_at,
      modifiedTime: blog.updated_at || blog.created_at,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Styles for the post body, which is HTML from the blog CMS (no classes of its own).
const BLOG_CONTENT = [
  "[&_h1]:mt-0 [&_h1]:mb-[0.8em] [&_h1]:font-['TT_Chocolates'] [&_h1]:text-[50px] [&_h1]:leading-[normal] [&_h1]:font-semibold [&_h1]:tracking-[0.03em] max-[1551px]:[&_h1]:text-[45px] max-[769px]:[&_h1]:mb-[0.6em] max-[769px]:[&_h1]:text-[28px]",
  "[&_h2]:mt-0 [&_h2]:mb-[0.6em] [&_h2]:font-['TT_Chocolates'] [&_h2]:text-[40px] [&_h2]:leading-[normal] [&_h2]:font-normal [&_h2]:tracking-[0.03em] max-[1551px]:[&_h2]:text-[30px] max-[769px]:[&_h2]:mb-[0.4em] max-[769px]:[&_h2]:text-[22px]",
  "[&_h3]:mx-auto [&_h3]:mt-0 [&_h3]:mb-[0.6em] [&_h3]:w-full [&_h3]:font-['TT_Chocolates'] [&_h3]:text-[30px] [&_h3]:leading-[normal] [&_h3]:font-normal [&_h3]:tracking-[0.03em] max-[1551px]:[&_h3]:text-[27px] max-[769px]:[&_h3]:mb-[0.4em] max-[769px]:[&_h3]:text-[20px]",
  "[&_h4]:mt-0 [&_h4]:mb-[0.6em] [&_h4]:font-['TT_Chocolates'] [&_h4]:text-[27px] [&_h4]:leading-[normal] max-[1551px]:[&_h4]:text-[24px] max-[769px]:[&_h4]:mb-[0.4em] max-[769px]:[&_h4]:text-[15px]",
  "[&_p]:mt-0 [&_p]:mb-[0.6em] [&_p]:font-['TT_Chocolates'] [&_p]:text-[27px] [&_p]:leading-[normal] max-[1551px]:[&_p]:text-[24px] max-[769px]:[&_p]:mb-[0.4em] max-[769px]:[&_p]:text-[15px]",
  "[&_ol]:my-0 [&_ol]:list-decimal [&_ol]:pl-[40px] [&_ol]:font-['TT_Chocolates'] [&_ol]:text-[27px] [&_ol]:leading-[normal] max-[1551px]:[&_ol]:text-[24px] max-[769px]:[&_ol]:mb-[0.4em] max-[769px]:[&_ol]:pl-[20px] max-[769px]:[&_ol]:text-[15px]",
  "[&_a]:text-[#b90124]",
  "[&_img]:mx-auto [&_img]:my-4 [&_img]:flex [&_img]:h-auto [&_img]:w-[60%] [&_img]:items-center [&_img]:justify-center",
].join(" ");
// Post body wrapper; tables inside the HTML get light grey cell borders.
const BLOG_PAGE_CONTENT =
  "mx-auto my-20 w-[80%] max-[769px]:my-8 max-[769px]:w-[90%] [&_table]:border-separate [&_table]:border-spacing-0 [&_:is(th,td)]:border-2 [&_:is(th,td)]:border-[#ddd] [&_:is(th,td)]:p-[10px] max-[769px]:[&_:is(th,td)]:border max-[769px]:[&_:is(th,td)]:p-2";

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const blog = await getPost(slug);
  if (!blog) notFound();

  const canonicalUrl = `${SITE_URL}/${blog.slug}/`;

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    image: [blog.banner_img],
    author: { "@type": "Person", name: blog.author_name || "TIS Team" },
    publisher: {
      "@type": "Organization",
      name: "TIS",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.webp` },
    },
    datePublished: blog.created_at,
    dateModified: blog.updated_at || blog.created_at,
    description: blog.meta_description,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
  };

  const faqSchema = blog.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: blog.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  return (
    <>
      <JsonLd data={blogSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <div className="m-0 w-full">
        <div>
          <div
            className="flex h-[75vh] max-[769px]:h-fit"
            style={{
              backgroundImage: `url(${blog.banner_img})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
            }}
          ></div>
          <div>
            <div className="relative flex min-h-[25vh] items-center justify-center bg-[#b90124] px-0 py-4 max-[769px]:min-h-[15vh]">
              <h1 className="mx-auto w-[70%] text-center font-[Helvetica] text-[clamp(15px,1.9vw,60px)] leading-[normal] font-light text-white max-[769px]:w-[85%] max-[769px]:text-[clamp(15px,4.5vw,60px)]">
                {blog.title}
              </h1>
            </div>
          </div>
        </div>

        <div
          className={BLOG_PAGE_CONTENT}
          style={{ fontFamily: "TT Chocolates" }}
        >
          {/* h6 (not p): paragraphs in the post body have their own styles */}
          <h6 className="text-[18px] md:text-[25px]">
            Published on {formatDate(blog.created_at)} by {blog.author_name}
          </h6>
          <div
            className={BLOG_CONTENT}
            dangerouslySetInnerHTML={{ __html: cleanContent(blog.content) }}
          />
        </div>
      </div>
    </>
  );
}
