import Header from "@/components/layout/header";
import Footer from "@/app/footer";

// Shared chrome for every regular site page. Landing pages and the payment /
// virtual-tour screens live in sibling route groups that don't use it.
export default function PagesLayout({ children }) {
  return (
    <>
      <Header />
      {/* The page's main landmark. `contents` keeps it out of the layout. */}
      <main id="main-content" className="contents">
        {children}
      </main>
      <Footer />
    </>
  );
}
