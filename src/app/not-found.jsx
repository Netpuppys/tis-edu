import Header from "@/components/layout/header";
import NotFoundContent from "@/components/common/NotFoundContent";
import Footer from "./footer";

export const metadata = {
  title: "Page Not Found",
};

// Rendered with a real 404 status for unknown URLs and missing blog posts.
export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <NotFoundContent />
      </main>
      <Footer />
    </>
  );
}
