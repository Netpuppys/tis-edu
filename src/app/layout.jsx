import { Forum, Raleway } from "next/font/google";
import "./globals.css";
import ProvidersWrapper from "./providers";
import ToastProvider from "@/components/common/toast/ToastProvider";
import { AnalyticsHead, AnalyticsNoScript, AnalyticsScripts } from "./scripts";
import { JsonLd } from "@/lib/seo";
import { SITE_SCHEMA } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/config";

// Heading font: h1-h6 and `font-serif`.
const forum = Forum({
  variable: "--font-forum",
  subsets: ["latin"],
  weight: "400",
});

// Text font: everything else (`font-sans`).
const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Boarding School in Dehradun India | CBSE Co-Ed Boarding School | Tulas International School",
    template: "%s | Tulas International School",
  },
  description:
    "Tulas International School is a CBSE-affiliated co-educational boarding school in Dehradun India for boys and girls from Class 4 to 12. Admissions open for 2026-27.",
  keywords: [
    "boarding school in dehradun india",
    "cbse co-ed boarding school in dehradun",
    "cbse boarding school in uttarakhand india",
    "coed boarding school in dehradun india",
    "residential school in uttarakhand india",
    "boarding school for boys and girls in dehradun",
    "class 4 to 12 boarding school in dehradun",
    "tulas international school dehradun",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Boarding School in Dehradun India | Tulas International School",
    description:
      "CBSE-affiliated co-ed boarding school in Dehradun, Uttarakhand for boys and girls from Class 4 to 12.",
    url: "/",
    siteName: "Tulas International School",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/tis-campus-og.jpg",
        width: 1200,
        height: 630,
        alt: "Tulas International School campus in Dehradun India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Boarding School in Dehradun India | Tulas International School",
    description:
      "CBSE-affiliated co-ed boarding school for boys and girls from Class 4 to 12.",
    images: ["/images/tis-campus-og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "education",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${forum.variable} ${raleway.variable} lining-nums`}
    >
      <head>
        <JsonLd data={SITE_SCHEMA} />
        <AnalyticsHead />
      </head>
      <body className="antialiased">
        <AnalyticsNoScript />
        <ProvidersWrapper>
          <ToastProvider>{children}</ToastProvider>
        </ProvidersWrapper>
        <AnalyticsScripts />
      </body>
    </html>
  );
}
