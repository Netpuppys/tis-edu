import { pageMetadata } from "@/lib/seo";
import WithdrawalPolicyClient from "./WithdrawalPolicyClient";

export const metadata = pageMetadata({
  title: "Withdrawal Policy",
  description:
    "Read the official student withdrawal policy of Tulas International School, a CBSE boarding school in Dehradun, Uttarakhand.",
  path: "/admission-procedure/withdrawal-policy/",
});

export default function WidthrawalPolicyPage() {
  return <WithdrawalPolicyClient />;
}
