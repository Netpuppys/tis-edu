import { pageMetadata } from "@/lib/seo";
import PrivacyPolicyClient from "./PrivacyPolicyClient";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Read Tulas International School's privacy policy to understand how we collect, use and protect the personal information of visitors, parents and students.",
  path: "/privacy-policy/",
});

export default function PrivacyPage() {
  return <PrivacyPolicyClient />;
}
