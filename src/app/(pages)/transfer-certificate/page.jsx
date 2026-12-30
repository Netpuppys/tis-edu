import { pageMetadata } from "@/lib/seo";
import TransferCertificateClient from "./TransferCertificateClient";

export const metadata = pageMetadata({
  title: "Transfer Certificate",
  description:
    "Search and download your child's Transfer Certificate (TC) online from Tulas International School, Dehradun.",
  path: "/transfer-certificate/",
});

export default function TransferCertificatePage() {
  return <TransferCertificateClient />;
}
