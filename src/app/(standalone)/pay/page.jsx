import { pageMetadata } from "@/lib/seo";
import PayClient from "./PayClient";

// Must be exported from a server component
export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Pay Fee Online",
  description: "Pay your school fee online at Tulas International School, Dehradun.",
  path: "/pay/",
  robots: { index: false, follow: true },
});

export default function PaymentPage() {
  return <PayClient />;
}
