# Tulas International School website

Source for [tis.edu.in](https://tis.edu.in): a Next.js 16 (App Router, React 19, React Compiler) site styled with Tailwind CSS v4 and some older plain CSS files, hosted on Vercel.

The layout follows the shared restructure guide used by the tulas_rev project (same folders, shared `Button`, `Wrapper`, `Popup`, `Slider`, toasts and `callApi`).

## Getting started

Requires Node.js 20 or newer (Vercel builds with Node 24).

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server. Regenerates the image-size manifest first. |
| `npm run build` | Production build. Regenerates the image-size manifest first. |
| `npm start` | Serves the production build. |
| `npm run lint` | ESLint (flat config in `eslint.config.mjs`). |

### Environment variables

All have working defaults, so local development needs no `.env` file.

| Variable | Default | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://tis.edu.in` | Canonical URLs and structured data |
| `NEXT_PUBLIC_BLOG_API_URL` | `https://cms.tis.edu.in/api/v1` | Blog list and blog posts |
| `NEXT_PUBLIC_API_URL` | empty | Base URL for `callApi` (leave empty when passing full URLs) |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:3000` | Payment gateway return URLs. **Must be set in production.** |
| `PAYNIMO_MERCHANT_CODE`, `PAYNIMO_SCHEME_CODE`, `PAYNIMO_ENCRYPTION_KEY` | fallbacks in the route code | Fee payment (`/pay`) |

In Vercel, `NEXT_PUBLIC_BASE_URL` and the `PAYNIMO_*` values are set for Production and Preview, `NEXT_PUBLIC_BLOG_API_URL` for Production only. `NEXT_PUBLIC_*` values are read at build time: redeploy after changing them.

## Project structure

```
src/
  app/                      Routes (Next.js App Router)
    layout.jsx              Root layout: metadata, analytics, JSON-LD, providers, ToastProvider
    globals.css             Tailwind import, theme tokens (@theme), v3 compatibility, fonts, global styles
    header.jsx              Site header: top bar, navbar + dropdowns, full-screen menu, floating buttons
    footer.jsx              Site footer
    scripts.jsx             Google Tag Manager / Analytics tags
    (pages)/                Regular site pages; layout.jsx adds the header, <main> and footer
      [slug]/               Blog posts at the site root, e.g. /my-post/ (from the blog API)
    (landing-pages)/        Ad landing pages under /boarding-school/ (own layout)
    (standalone)/           /pay, /payment-*, /virtual-tour (no site chrome)
    api/payment/            Payment gateway initiate + callback routes
  components/
    common/                 Shared building blocks: Button, Wrapper, Popup, Slider, Image, PageHeader,
                            SectionHeading, ThankYou, Chatbot, toast/, loader/
    forms/                  Enquiry, contact and webinar forms, shared form fields
    layout/                 Footer parts (links, socials, copyright)
    pages/                  Sections used by one page or page family (home/, boarding-school/)
  context/                  React context providers (mobile breakpoint, UTM tracking)
  hooks/                    Custom hooks (OTP verification)
  lib/
    config.js               Site-wide constants: URLs, phone numbers, social links, API endpoints
    seo/                    Page metadata helper (index.jsx) and JSON-LD structured data (schema.js)
    api/                    callApi.js (axios client + useApiCall hook) and the lead CRM calls
    data/                   Static content: navigation, webinars, transfer certificates, states
    generated/              Build output, do not edit by hand (image-sizes.json)
  styles/                   Plain CSS, one folder per site section, mirroring the routes
  assets/fonts/             Self-hosted fonts referenced from globals.css
  proxy.js                  Redirects old file URLs to their new locations
public/
  pages/<route>/            Images used by one page, in a folder named after its route
  common/<kind>/            Images shared by several pages (icons, logos, headers, ...)
  MandatoryPDF/, newpdf/, TransferCertificate*/   PDFs; their URLs are linked externally, do not rename
archive/                    Unused files kept for reference; not built or served (see archive/README.md)
scripts/
  generate-image-manifest.mjs   Reads image sizes from public/pages and public/common
```

Within a route folder, `page.jsx` is a server component that holds the page's metadata and renders the page body, which lives next to it in `XxxClient.jsx` (for example `about-tis/why-choose-us/WhyTisClient.jsx`).

## Conventions

**Imports.** `@/` points at `src/`, e.g. `import Button from "@/components/common/Button"`.

**Images.** Put the file in `public/pages/<route>/` (one page) or `public/common/<kind>/` (shared) and use the shared component with a plain path:

```jsx
import Image from "@/components/common/Image";

<Image src="/pages/about-tis/awards-achievements/2023.webp" alt="Award ceremony 2023" />
```

Width and height come from `src/lib/generated/image-sizes.json`, which is rebuilt on every `dev` and `build`, so there is no need for static imports. Use lowercase, hyphenated file names. Images are browser-cached for a week: when you replace an image, give the new file a new name.

**Styling.** Tailwind v4 is configured in CSS: there is no `tailwind.config.js`. Colours, shadows and animations are theme tokens in `src/app/globals.css` (`bg-primary`, `text-navy`, `animate-nav-underline`, …); use the tokens rather than raw hex values in new code. Older sections still use the CSS files in `src/styles/`, imported by the component that needs them. The header is Tailwind only; its breakpoints are `max-[769px]:` style variants (one pixel up, so 768px itself is included).

The site was designed on Tailwind v3, and `globals.css` keeps it looking the same on v4: v3 colours and font stacks, v3 border/placeholder/cursor defaults, element defaults in the base layer, and a `siblings:` variant that reproduces v3's `space-x/space-y` (`siblings:mt-4 siblings:mb-0` = v3 `space-y-4`). Tailwind v4 needs Safari 16.4+, Chrome 111+ or Firefox 128+.

**Shared components.** For new sections use `Button`/`LinkButton`, `Wrapper`, `Popup` and `Slider` from `src/components/common/` (see the restructure guide for their variants and props). `useToast()` shows toast messages. Client-side requests go through `useApiCall().callApi` from `@/lib/api/callApi`; it never throws, so check the returned `status`.

**Site-wide values.** Phone numbers, emails, URLs and social links live in `src/lib/config.js`. Change them there, not in components.

**Page metadata.** Build it with `pageMetadata()` from `@/lib/seo` so titles, canonical URLs and Open Graph tags stay consistent.

**Moving or renaming public files.** Old URLs may be linked from search results or other sites. Add an entry to `src/lib/data/legacyAssetRedirects.json` (and, for a new top-level folder, to the matcher in `src/proxy.js`) so the old URL redirects. Never rename PDFs.

## Deployment

The Vercel project is `tis-edu-3gi2`. Every push to `main` deploys to production at tis.edu.in; other branches and `vercel deploy` produce preview URLs.

Before merging to `main`, run `npm run build` and check the preview deployment.
