# BLUSH Frontend

Frontend workspace for the BLUSH reusable beauty business website solution. The fictional demonstration includes responsive navigation, English display headings with theme-matched typography, an introduction, three featured service examples with working category filters, bridal packages, optional offers, a filterable horizontal editorial gallery, clearly fictional sample feedback, trust guidance, and contact information.

## Technology stack

- React with TypeScript
- Vite for local development and production builds
- Tailwind CSS v4 through its Vite plugin
- Motion for React interactions and reveal animation
- ESLint with the TypeScript ESLint recommended rules

## Prerequisites

- Node.js 20.19+, 22.13+, or 24+ (use a supported Node.js release)
- npm 10+

## Installation

From this directory, install dependencies:

```sh
npm install
```

## Development commands

```sh
npm run dev         # Start Vite's development server
npm run typecheck   # Check TypeScript project references
npm run lint        # Run ESLint
npm test            # Run theme registry, storage, and contrast tests
npm run build       # Type-check and create a production build in dist/
npm run preview     # Preview the production build locally
```

## Project structure

```text
public/
  favicon.svg          BLUSH demo favicon
  images/              Four optimized local editorial demo photographs
src/
  assets/              Imported assets
  components/
    layout/            Brand mark, navigation, theme selector, and footer
      sections/          Homepage, services, packages, offers, gallery, and trust sections
  config/
    business.ts        Fictional business content and optional contact details
    contact.ts         Normalized public telephone and WhatsApp links
    images.ts          Central demo image map, dimensions, and source metadata
    offers.ts          Optional illustrative offer data
    packages.ts        Bridal package examples and inclusions
    services.ts        Typed service catalogue and category definitions
    gallery.ts         Typed categories and editorial demo gallery items
    testimonials.ts    Clearly fictional sample feedback for layout demonstration
    trust.ts           Configurable general service guidance for the demo
  services/
    appointment.ts     Appointment validation and WhatsApp message helpers
  data/                Structured business content (add when needed)
  hooks/               Reusable React hooks (add when needed)
  pages/
    HomePage.tsx       Home page composition
  theme/
    themes.ts          Typed theme registry and storage helpers
    ThemeProvider.tsx  Global theme state and document styling
  sections/            Page sections (add when needed)
  services/            Frontend integrations and helpers (add when needed)
  types/               Shared TypeScript types (add when needed)
  utils/               General utilities (add when needed)
  App.tsx              Application root
  index.css            Tailwind entry point and global reset
  main.tsx             React application entry point
```

## Design system

`src/theme/themes.ts` defines the typed Rose Atelier, Sage Serenity, and Noir Elegance themes. Each supplies semantic tokens for surfaces, text, accents, actions, borders, inputs, focus, overlays, shadows, typography, and page/header/hero/section/card/action/frame/footer gradients. `src/index.css` maps semantic colors to Tailwind v4 utilities and applies layered gradient treatments throughout the page; form controls retain clear, high-contrast surfaces. The theme selector previews each palette with a gradient swatch. Brand glyphs retain their official colors.

`ThemeProvider` applies the selected tokens and `data-theme` to the document root. Components can call `useTheme()` inside the provider to read `theme` and call `setTheme('sage-serenity')`, for example. The default is `rose-atelier`. A validated theme ID is stored under `blush.theme` in localStorage. Missing, invalid, or inaccessible storage falls back safely, and switching still works for the current session.

The navbar’s **Theme** control opens a panel with palette and typography previews. Selecting a theme updates the page immediately and keeps the panel open. Escape, clicking outside, or moving keyboard focus away closes the panel. The control stays visible beside the mobile menu toggle.

The heading and body pairs are Playfair Display and DM Sans, Cormorant Garamond and Manrope, and Bodoni Moda and Montserrat. Those English theme fonts load from Google Fonts. Display headings use the selected theme's serif font, while supporting text uses its readable sans-serif. This keeps typography matched as visitors switch between Rose Atelier, Sage Serenity, and Noir Elegance. The hero headline uses Petit Formal Script as a large, calligraphic focal point across all themes, with a responsive size and line-height for small-screen wrapping. Google Fonts uses `display=swap`; local cursive fallbacks keep the headline readable if the font request is unavailable.

## Motion and accessibility

The shared `src/components/Reveal.tsx` component uses Motion's `useInView` with a 12% visibility threshold. Sections and meaningful content groups stay hidden until they enter view, then settle with a staggered opacity, vertical, and scale reveal. Focus within a reveal makes it visible immediately. Reduced-motion visitors see content immediately without entrance movement. Service, bridal, review, offer, trust, gallery, and footer groups reveal on scroll; cards lift on hover. The hero uses Petit Formal Script with gradient text, a gradient-edged arch frame, a clipped image reveal, and a staggered text entrance. The navbar enters from above on landing/refresh and is the only frosted-glass surface. Navigation links use a rounded tint, subtle lift, and shadow on hover/focus instead of an underline. Buttons shift their gradients and shadow on hover and press.

The hero-frame treatment is ready, but the currently added salon landscape is a watermarked iStock preview and is not included in the site. Replace the hero asset in `src/config/images.ts` with the licensed, unwatermarked original before publishing the refreshed hero.

Foundational primitives in `src/components/` are:

- `Button`: primary, secondary, outline, and ghost variants; three sizes; native disabled and ARIA props; visible keyboard focus.
- `Container`: consistent content or wide maximum width and responsive side padding.
- `SectionHeading`: optional eyebrow and description, left or centered alignment, and level 2 or 3 heading.
- `Badge`: restrained neutral or theme accent treatment.
- `StudioImage`: responsive aspect ratios and object fit, meaningful alt text from image data, lazy loading by default, and a readable fallback when an image fails.

Use visible text for button names. For icon-only buttons, pass an `aria-label` through the standard button props.

## Demo image conventions

`src/config/images.ts` is the centralized image map. It groups four local WebP assets by purpose (hero, bridal makeup, hair styling, skincare, nail art, and portfolio) and stores descriptive alt text, photographer, and the original photo-page URL with each image. The files live in `public/images/`; `StudioImage` consumes this data, keeping UI components independent of individual URLs.

The four selected photo pages are marked free to use under the Unsplash License. The [Unsplash License](https://unsplash.com/license) allows free commercial and non-commercial use and does not require attribution, though attribution is appreciated. The license does not automatically clear rights in recognizable people, trademarks, or artwork, and imagery must not imply that a person or brand endorses the demo. These are editorial demo references only, not BLUSH client work or proof of services. Keep the photo page and photographer metadata when changing or replacing assets.

The demo images are local WebP files, so the page does not need Unsplash at runtime. For a client site, replace the files in `public/images/` and update the corresponding entries in `src/config/images.ts` with client photos and accurate alt text/source notes; component APIs stay the same. Do not keep stock images in a client portfolio or present them as work performed by that business.

## Gallery and trust content

The service entries live in `src/config/services.ts`; the homepage shows up to three available entries marked `featured`, with working filters for the categories represented by those cards. The current showcase uses one Hair, one Skin, and one Makeup example. Prices and descriptions are illustrative demo content.

The gallery categories and image entries live in `src/config/gallery.ts`. Visitors can filter by category, swipe or scroll through the horizontal image rail, use its previous/next controls, and open images in an accessible modal with keyboard navigation. The current photos are editorial demo references, not BLUSH work or client results. Replace them with the business's approved portfolio images and accurate descriptions before presenting a client gallery.

`src/config/testimonials.ts` contains fictional copy explicitly labelled as sample feedback. Replace it only with genuine feedback that the business is authorized to publish; configure a date or rating only when it has been verified. `src/config/trust.ts` holds general guidance and should be replaced with accurate, supportable business details. It intentionally contains no awards, certifications, customer counts, or other unverified credentials.

## Business configuration

`src/config/business.ts` contains the fictional BLUSH studio name, category, messaging, address, hours, social configuration, English hero tagline, and section headings. Services, packages, and offers are separate typed data modules in `src/config/`. Service pricing supports fixed, starting-from, and consultation-required types, with Indian rupee formatting in the service cards. The configured sample prices and packages are illustrative and should be confirmed or replaced before publication.

Offers are optional. If `src/config/offers.ts` exports an empty array, the offers section and its navigation link are omitted. Offer text, applicability, validity, and terms should be reviewed before being used for a real business.

The square footer location card reads `contact.mapsUrl` and `contact.mapLocationLabel` from `src/config/business.ts`. Keep the label in sync with the map destination when changing the link. The map artwork is decorative, and selecting the card opens the configured location in Google Maps. The Instagram link reads `socialLinks.instagram` from the same file. Set the URL to `null` to hide it. The demo Instagram link points to the platform homepage until a verified business profile is available.

## Contact environment variables

Contact links are read by `src/config/contact.ts` from these Vite variables:

```dotenv
VITE_BUSINESS_PHONE=+91XXXXXXXXXX
VITE_BUSINESS_WHATSAPP=91XXXXXXXXXX
```

For a future client, copy `.env.example` to `.env.local` and replace the placeholders with that business's telephone number and WhatsApp number. Numbers can include the full international country code; a 10-digit Indian number is normalized with the `+91` country code. Phone links use `tel:` and the direct WhatsApp link uses `https://wa.me/` with digits only. Invalid or missing values do not render links.

The footer opens a direct WhatsApp chat without a message. The appointment form uses the same destination and adds its separately generated enquiry message. Set `VITE_BUSINESS_WHATSAPP` in the Vercel project for each deployment environment that needs the link, then redeploy after changes.

Vite variables with the `VITE_` prefix are included in the client-side application and are public configuration, not secrets. Do not put credentials or other private values in them. `.env.local` is ignored by the supplied `.gitignore`; `.env.example` contains placeholders only.

## Appointment enquiry

The appointment enquiry section is linked from the navigation, hero, introduction, services, bridal package cards, and footer. Its service options come from the available entries in `src/config/services.ts`.

Full name, Indian mobile number, service, preferred date, and preferred time are required. The mobile number accepts a 10-digit Indian number beginning with 6–9, with an optional `+91` prefix and common separators. Past dates are blocked by the native date input and checked again on submit. Preferred times are limited to 9:00 AM–8:00 PM in 30-minute increments. Additional requirements are optional and limited to 500 characters. Validation messages are associated with fields, announced in a summary, and focus moves to the first invalid field.

On valid submission the page prepares a structured, URL-encoded WhatsApp click-to-chat message using the configured `VITE_BUSINESS_WHATSAPP` destination and opens it in a new tab. A visible link is also provided if the browser blocks the automatic tab. The visitor must review and send the message in WhatsApp; opening WhatsApp does not submit the enquiry automatically. If the number is missing or invalid, the form shows an error and does not open a malformed link. Name, phone, and message values stay in page memory only; this frontend does not persist or log them. The appointment is a request and is confirmed only after the business responds.

## Responsive quality checks

The full page was reviewed in Chromium at 320, 375, 390, 430, 768, 820, 1024, 1280, 1366, 1440, and 1920 px. The audit covered navigation, hero and intro, service filters, packages and offers, gallery filters and lightbox, testimonials and trust content, enquiry validation, and footer. No horizontal overflow remained at the tested widths.

Keyboard checks covered mobile navigation tab order, Escape close and focus return, gallery lightbox arrow-key navigation, close/previous/next controls, and focus return to the gallery item. Service and gallery filters, form validation, and the safe WhatsApp click-to-chat review page were exercised. A synthetic QA enquiry was used; no WhatsApp message was sent. All 17 page image instances loaded after scrolling through the page, with no broken image or console error observed.

Phase 6 adjustments removed a forced narrow-screen minimum width, tightened the hero title and stacked CTA controls for small screens, and changed bridal package columns for tablet readability. Phase 7 adds SEO-safe production metadata, explicit image dimensions, and deployment-specific crawl controls; it does not redesign the page.

## SEO and production metadata

The document title and description identify this as a fictional website demo. The static HTML includes viewport and theme metadata, Open Graph and Twitter text metadata, and the local SVG favicon. The HTML keeps `noindex, nofollow` by default. This protects local and demo builds from being presented as a real salon website.

Set the optional, build-time `SITE_URL` to the verified canonical public origin when intentionally publishing an indexable deployment. For a temporary demo deployment, keep the fictional demo identity clear throughout the page and sharing metadata:

```dotenv
SITE_URL=https://verified-client-domain.example
```

Use the origin only (HTTPS, with no path, query, or fragment). With a valid value, the Vite build plugin sets the canonical URL, changes robots to `index, follow`, emits absolute social image metadata, and generates a homepage-only `sitemap.xml` and an allowing `robots.txt`. With no value, there is no canonical or sitemap, the document remains `noindex, nofollow`, and generated `robots.txt` disallows crawling. Invalid values also leave SEO disabled. These two files are generated in `dist/`, rather than maintained as static public files. The example above is illustrative; do not deploy it as a domain.

`SITE_URL` has no `VITE_` prefix and is read only by Vite during the build; it is not bundled for the browser. Contact variables with `VITE_` are public browser configuration and must never contain secrets. Keep client contact values in ignored `.env.local`; `.env.example` contains placeholders. Do not put credentials or private client data in source, docs, or public environment variables.

No JSON-LD is emitted for this fictional demo. A `LocalBusiness` record should wait until the actual client supplies verified business identity, address, hours, and other applicable details. Add social profiles only when verified; add review or rating markup only for eligible, genuine content. Do not mark the fictional sample feedback as real reviews. A web app manifest is omitted because this site does not currently offer an installable app experience.

## Image delivery and build size

The four local WebP images in `public/images/` were inspected: bridal 1200×1800 (195,286 bytes), hair 1200×800 (178,340 bytes), nails 1200×1800 (118,678 bytes), and skincare 1200×1800 (124,916 bytes), 617,220 bytes total (about 603 KiB). Existing WebP assets were retained because no visible quality issue justified recompression. Their dimensions are centralized in `src/config/images.ts` and passed to images to reserve intrinsic layout space. Existing wrappers preserve the intended portrait/landscape crops. Images load lazily by default; the single hero image is eager with high fetch priority and responsive `sizes`. No responsive image variants are available, so the browser currently receives one source per image. Google Fonts adds an external stylesheet and font requests as described above.

The Step 02 production build emits one JavaScript entry at 268.85 kB (82.98 kB gzip), one CSS file at 33.10 kB (6.80 kB gzip), and `index.html` at 2.06 kB (0.75 kB gzip). No package dependency or code-splitting change was needed. These are build artifact sizes, not Lighthouse or runtime performance scores.

## Phase 7 verification

The production build was checked in Chromium: the page title, single H1 and section heading hierarchy, semantic landmarks, navigation links, local images, Hair service filter, Bridal Makeup gallery filter, lightbox open/close behavior, and enquiry form validation were exercised. A synthetic valid enquiry generated the expected WhatsApp review link; the WhatsApp message was not sent. Both unconfigured demo metadata and a test-only valid HTTPS origin build were checked; the default `dist/` was rebuilt afterward without a production domain. `npm run typecheck`, `npm run lint`, and `npm run build` pass. Lighthouse is not installed in this environment and no Lighthouse scores are claimed. There is no automated test script; responsive checks from Phase 6 remain documented above.

## Environment configuration

Copy `.env.example` to `.env.local` for local values. Keep the example file limited to placeholders and update only `.env.local` for client-specific contact values.

## Vercel deployment

The deployment platform is Vercel. `vercel.json` pins the Vite framework, `npm ci` install command, `npm run build` build command, and `dist` output directory. In Vercel Project Settings set the **Root Directory** to `frontend/`; environment values are scoped in the Vercel project rather than committed. The site has one homepage with hash navigation, so it needs no API routes or custom SPA rewrite for current pages.

Deployment procedure:

1. In Vercel, reuse an existing BLUSH demo project if one is already linked to this app. Otherwise create one with root directory `frontend/` and framework preset Vite. Do not create a second project for an existing deployment.
2. Confirm `npm ci`, `npm run build`, and `dist` are the install, build, and output settings (also declared in `vercel.json`).
3. Add `VITE_BUSINESS_PHONE` and `VITE_BUSINESS_WHATSAPP` as public Production variables only when the demo contact values are approved for public display. They are compiled into the browser and are not secrets. Add no credentials.
4. Deploy the production branch. After Vercel assigns the public HTTPS origin, set `SITE_URL` to that exact origin (no path/trailing subpath) in the Production environment and redeploy. This produces the matching canonical URL, Open Graph/Twitter image URLs, sitemap, and crawlable robots rules. Leave `SITE_URL` blank on local and preview builds unless those builds should intentionally be indexable.
5. Test the public HTTPS URL, image requests, hash navigation, service and gallery filters, lightbox, form validation, and WhatsApp review handoff. Do not send an enquiry message. Check a narrow mobile viewport and browser console before sharing the demo.

For local development run `npm ci`, then `npm run dev`; use `npm run typecheck`, `npm run lint`, and `npm run build` before deployment. `npm run preview` serves the generated `dist/` locally. Keep `.env.local` out of Git.

For a real client, first replace the fictional BLUSH identity, sample service/package/offer content, sample feedback, stock/editorial imagery, contact values, and any claims with client-approved verified data. Use the client's authorized photography and genuine approved feedback. Set `SITE_URL` to the client's verified canonical domain. Do not publish demo contact values or claim that an enquiry is a confirmed booking.

The deployed V1 remains frontend-only: filters, lightbox, validation, and WhatsApp message generation run in the browser. Appointment requests are not stored or confirmed by the site. Real booking management, persistence, authentication, admin tools, payment processing, and automated messaging require separately scoped backend work and are not part of this deployment.

## Phase 8 deployment status

Deployment configuration is prepared, but no Vercel account or project could be inspected from this session: the Vercel integration repeatedly requested authorization and returned no account/project data, the Vercel CLI is not installed, and there is no `.vercel/project.json`. No project was created and no deployment URL or Vercel environment variables are claimed. Complete account authorization and project discovery before deployment to avoid creating a duplicate project; then perform the live checks above.
