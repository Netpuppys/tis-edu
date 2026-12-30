import { JsonLd, pageMetadata } from "@/lib/seo";
import { BLOG_LIST_SCHEMA } from "@/lib/seo/schema";
import BlogListClient from "./BlogListClient";
import Header from "@/components/common/PageHeader";

export const metadata = pageMetadata({
  title: "Tulas International Boarding School Dehradun Blog",
  description:
    "Tulas International School One among top boarding, residential, CBSE, Co-ed boarding schools in Dehradun, Uttarakhand India. Visit blog for latest updates.",
  path: "/blog/",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd data={BLOG_LIST_SCHEMA} />

      <Header
        headerImg="/pages/blog/blogs.webp"
        headerImgMobile="/pages/blog/blogs-mobile.webp"
        title={"Blogs"}
        subtitle={
          "Your window into the inspiring world of talent, creativity, and culture at TIS"
        }
      />
      <BlogListClient />
    </>
  );
}
