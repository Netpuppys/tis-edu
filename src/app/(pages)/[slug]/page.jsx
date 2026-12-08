import { cache } from "react";
import { notFound } from "next/navigation";
import { BLOG_API_URL, SITE_NAME, SITE_URL } from "@/lib/config";
import { DEFAULT_OG_IMAGE, JsonLd } from "@/lib/seo";
import "@/styles/quick-links/blog.css";
import "@/styles/common/page-header.css";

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
  if (!res.ok) throw new Error(`Blog API responded ${res.status} for "${slug}"`);
  const { data } = await res.json();
  return data || null;
});

// Strip script tags and turn empty paragraphs into spacing.
const cleanContent = (content = "") =>
  content.replace(/<p><\/p>/g, "<br /><br />").replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, "");

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getPost(slug);
  if (!blog) return { title: "Page Not Found", robots: { index: false, follow: true } };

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
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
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

      <div className="blog-page-container">
        <div className="header">
          <div
            className="heading-outer"
            style={{
              backgroundImage: `url(${blog.banner_img})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
            }}
          ></div>
          <div className="middle">
            <div className="top">
              <h1 className="top-heading">{blog.title}</h1>
            </div>
          </div>
        </div>

        <div className="blog-page-content" style={{ fontFamily: "TT Chocolates" }}>
          {/* h6 (not p): .blog-page-content p has its own styles */}
          <h6 className="text-[18px] md:text-[25px]">
            Published on {formatDate(blog.created_at)} by {blog.author_name}
          </h6>
          <div className="content-div-blog" dangerouslySetInnerHTML={{ __html: cleanContent(blog.content) }} />
        </div>
      </div>
    </>
  );
}
