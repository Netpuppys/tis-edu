import { EXTERNAL_LINKS, SITE_NAME } from "@/lib/config";

// Shared by the desktop bottom bar and the mobile footer.
export default function Copyright() {
  return (
    <p className="copyright-text" suppressHydrationWarning>
      Copyright © {new Date().getFullYear()} {SITE_NAME}, Dehradun | All Rights Reserved
      <br />
      Designed and Managed By{" "}
      <a style={{ textDecoration: "none", color: "#fff" }} target="_blank" rel="noopener" href={EXTERNAL_LINKS.agency}>
        NetPuppys
      </a>
    </p>
  );
}
