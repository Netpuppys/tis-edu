# archive/

Files that the current site no longer uses, kept here instead of being deleted.

When the project moved to the `src/` layout, these files had no remaining
imports or references. Every route and every asset the site uses lives in
`src/` and `public/`; nothing in this folder is built, bundled or served.

Each file keeps its original path, prefixed with `archive/`. For example
`app/faq/FAQSchema.js` is now `archive/app/faq/FAQSchema.js`.

| Folder | What it is |
| --- | --- |
| `app/`, `components/`, `lib/`, `styles/` | Old components replaced by shared ones in `src/` (e.g. the two webinar landing pages now share `src/components/pages/boarding-school/webinar/`) and dead code (backup home page, unused form, unused loading screens) |
| `public/` | Images and fonts that no page referenced (about 115 MB), plus the original PNG/JPG files under `public/pages/` and `public/common/` that were replaced by WebP copies at the same path (same name, `.webp` extension) |
| `src/` | Header files replaced when the header moved to Tailwind in `src/app/header.jsx`: the old Navbar, NavMenu, MobileNestedLinks, PhotoGridItem components and their CSS; also `assets/fonts/urw-din-arabic.ttf`, a font no page used; `styles/`, the whole former `src/styles/` folder, whose rules are now Tailwind classes in the components; `context/MobileContext.jsx`, the JS `isMobile` switch now replaced by Tailwind `md:` classes and Swiper `breakpoints`; and unused components (`HeroLanding`, `HeroTextLanding`, `BubbleLanding`, home `SixthSection`) |
| `__check_*.js`, `.seo_batch1.py` | One-off scripts from earlier SEO and syntax checks |

## Using a file again

Move it back into `src/` (code) or `public/` (assets) and import or reference
it from there. Do not move code back to a root-level `app/` folder: Next.js
would use it instead of `src/app/` and the site would break.

This folder is listed in `.vercelignore`, so Vercel leaves it out of deploys.
