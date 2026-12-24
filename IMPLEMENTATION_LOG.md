# BLUSH implementation log

## Step 00 — Existing project baseline audit

Audit date 2026-12-20, using the session date. The execution host clock reported 2026-12-22 UTC.

### Scope and status

Read `AGENTS.md`, `PLAN.md`, `frontend/README.md`, and `DesignBugFix.md`. Inspected the source, build configuration, assets, and Git state. Only this log was added. No application behavior, styles, dependencies, environment values, or deployment settings were changed.

### Architecture

- `frontend/src/main.tsx` mounts React in strict mode. `App.tsx` renders `pages/HomePage.tsx`, which composes the shared header, footer, and page sections.
- `components/layout/Navbar.tsx` provides sticky navigation, a mobile menu below the `lg` breakpoint, and Escape handling. Links target page anchors. `Footer.tsx` renders optional contact and social details.
- `HeroSection.tsx` and `IntroductionSection.tsx` use business configuration and `StudioImage`. Service cards and filters live in `ServicesSection.tsx` and `ServiceCard.tsx`. Packages, offers, gallery, fictional testimonials, enquiry guidance, and the enquiry form each have their own section component.
- `src/config/` contains typed business, contact, image, service, package, offer, gallery, testimonial, and trust data. `src/services/appointment.ts` contains form validation and WhatsApp message generation. The gallery uses a native dialog with keyboard controls.
- Tailwind CSS v4 is integrated through `vite.config.ts`. `src/index.css` defines palette, typography, spacing, and other tokens, with `@theme inline` mappings. TypeScript uses strict project references and ESLint uses the TypeScript recommended configuration.
- npm and `package-lock.json` manage dependencies. `frontend/vercel.json` specifies Vite, `npm ci`, `npm run build`, and `dist`. The repository expects the Vercel Root Directory to be `frontend`.

### Contact and deployment baseline

- Source reads `VITE_BUSINESS_PHONE` and `VITE_BUSINESS_WHATSAPP` in `src/config/contact.ts`. It normalizes contact input, assumes India for a 10-digit number, and omits links for missing or invalid values. The footer consumes the direct WhatsApp URL without a message. The separate appointment flow builds a prefilled message in `services/appointment.ts`.
- `business.ts` currently leaves address, opening hours, and Instagram unconfigured. There is no Maps configuration or location card. The footer already renders Instagram when a valid web URL is configured.
- `SITE_URL` is read at build time by the Vite SEO plugin. A valid HTTPS origin enables canonical and social URLs, sitemap generation, and indexing. The local build had no canonical or sitemap, retained `noindex`, and generated `robots.txt`.
- `.env.example` lists `VITE_APP_NAME`, `VITE_BUSINESS_PHONE`, `VITE_BUSINESS_WHATSAPP`, and `SITE_URL`. `VITE_APP_NAME` has no source reference. The local environment file exists and is Git-ignored. No environment values were recorded. `VITE_` values are included in the browser build.
- The supplied public URL could not be opened by the web tool. Live behavior and Vercel dashboard settings were not verified. No deployment was made. `PLAN.md` still describes Phase 8 as blocked, while the user supplied a deployment URL. Confirm the deployed revision and settings separately.

### Theme readiness

- `src/index.css` contains the hardcoded brand palette, raised surface, action hover, shadow, and system font stacks. Its `color-scheme` is fixed to `light`. `index.html` and `public/favicon.svg` also contain fixed colors.
- Palette-specific utilities occur in `Badge.tsx`, `Button.tsx`, `StudioImage.tsx`, `Navbar.tsx`, and the appointment, bridal package, offer, portfolio, service, and trust sections. Examples include `bg-blush`, `text-rose-ink`, and `ring-rose`. Semantic utilities such as `bg-canvas`, `text-ink`, and `bg-action` already provide a useful base.
- For the approved theme step, map every visual role to theme-specific CSS variables and bind Tailwind typography utilities to variable font stacks. Keep a single root theme attribute and a shared selector. Review focus rings, image fallbacks, contrast, hover states, native controls, and the static browser theme color for all three themes. Place the selector outside the collapsible navigation list so it remains visible on narrow screens.

### Likely files for future approved steps

- Maps and Instagram configuration and rendering — `src/config/business.ts`, `src/components/layout/Footer.tsx`, and potentially a new location card component. Update `pages/HomePage.tsx` and `layout/Navbar.tsx` only if the approved design adds a section or anchor.
- Direct WhatsApp chat — `src/config/contact.ts` and `layout/Footer.tsx` already support an unprefilled link. Review the approved destination and country code before changing any behavior. Keep the separate enquiry flow unchanged unless its scope is explicitly revised.
- Themes and selector — `src/index.css`, `layout/Navbar.tsx`, a new selector component and theme configuration module, and `App.tsx` or `main.tsx` if shared state or persistence is needed. Review `index.html` and `public/favicon.svg` for fixed branding.

### Verification and Git

Executed in `frontend/` unless noted otherwise.

- `node --version`, `npm.cmd --version`, `git --version` reported Node 23.6.0, npm 11.5.2, and Git 2.50.1.
- `npm.cmd ls --depth=0` succeeded. Direct dependencies include React and React DOM 19.3.1, Vite 8.4.4, Tailwind CSS 4.3.5, TypeScript 5.9.3, and ESLint 9.39.5. The package output showed no warnings.
- `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd run build` all exited 0. The build transformed 45 modules and emitted 259.47 kB JavaScript and 32.43 kB CSS, reported as 79.70 kB and 6.68 kB gzip. No warnings appeared in these runs.
- No test script or source test files were found. Runtime interactions and responsive layouts were reviewed from source during this audit. Earlier manual browser checks are documented in the existing project documentation and were not repeated here.
- `git status --short --branch` at baseline reported branch `improve` with a clean working tree. `git rev-parse --show-toplevel` confirmed the repository root. The frontend contains ordinary tracked files and no Git links. No Vercel link metadata was present locally.

### Risks and open decisions

- The supplied Maps destination needs appropriate demo labeling and confirmation before representing a fictional studio location. The supplied Instagram destination is the platform homepage. A verified business profile can be configured later.
- Confirm the WhatsApp country code and intended destination before implementing the requested direct link. The current normalizer assumes India for 10-digit inputs. Preserve the existing prefilled enquiry workflow separately.
- The static theme color, favicon, and palette-specific utilities can remain visually tied to Rose Atelier when themes change. Contrast and keyboard/mobile visibility need verification after implementation.
- The project previously documented an engine warning on Node 23. Use a supported Node major listed in the README for reproducible builds. No warning appeared in the checks above.
- `SITE_URL` changes indexing behavior. Decide whether the fictional public demo should be indexable before configuring it. Live deployment configuration and browser behavior remain unverified.

Step 00 is an audit only. Upcoming features await approval.

## Step 01 — Business location and social integration

Audit and implementation date 2026-12-20, using the session date.

### Changes

- Added a clickable location card in the existing footer, using the configured Google Maps URL. No address or map embed was added.
- Added paired Instagram and WhatsApp brand glyph links in the footer. The Instagram destination is the supplied platform homepage. Both links open in a new tab with descriptive labels and visible focus styles.
- `src/config/business.ts` centralizes the Maps and Instagram destinations. The existing `VITE_BUSINESS_WHATSAPP` configuration supplies the direct chat destination and the appointment handoff. The local value already matched the supplied international number, so `.env.local` was left unchanged. No environment values were printed or added to tracked configuration.
- Direct footer chat has no query string. The appointment form continues to generate a separate encoded message for the same destination.
- Added local brand glyphs adapted from Bootstrap Icons and their MIT notice. No dependencies were installed.

### Files

- Created `frontend/src/components/LocationCard.tsx`, `frontend/src/components/SocialLinks.tsx`, and `frontend/public/licenses/bootstrap-icons.txt`.
- Modified `frontend/src/config/business.ts`, `frontend/src/components/layout/Footer.tsx`, `frontend/README.md`, `PLAN.md`, and `IMPLEMENTATION_LOG.md`. No files were deleted.

### Verification

- `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd run build` passed. The build transformed 47 modules and produced 262.80 kB JavaScript and 34.10 kB CSS, reported as 81.01 kB and 6.83 kB gzip.
- A local Vite server-rendering check verified the exact three footer destinations, new-tab attributes, the absence of a direct-chat query string, and the appointment message and destination. Invalid or missing contact, Maps, and Instagram configuration was checked for omitted links.
- A full-page render check verified internal anchor targets and local image paths. No WhatsApp message was sent.
- The local development server started. Browser access to both localhost and the loopback address timed out, so desktop and mobile visual inspection and screenshots were unavailable. Responsive wrapping, touch sizes, labels, and focus styling were reviewed in source.

### Limitations and deployment

- The supplied Instagram destination is a generic homepage. The fictional demo should not imply a verified business profile or address.
- Vercel settings and the deployed site were not changed or tested. Confirm the Production `VITE_BUSINESS_WHATSAPP` value matches the approved destination before a future deployment. No deployment was performed.

### Step 01 follow-up — Location tile and brand colors

- Reworked `LocationCard.tsx` into a square, clickable tile with a decorative map illustration and the locality label shown by the supplied Google Maps link. The label is stored with the link in `business.ts`. The tile still opens the original destination. The artwork does not depict verified streets or a business address.
- Added reusable `BrandIcons.tsx` and updated `SocialLinks.tsx` with the Instagram gradient and WhatsApp green. The enquiry buttons now include the WhatsApp glyph.
- `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd run build` passed. A local server-rendering check verified the square tile, original Maps destination, brand colors, and enquiry icon. The supplied map link was opened to confirm its locality label. The local design was not visually checked in a browser. No deployment was performed.

## Step 02 — Global three-theme architecture

Implementation and verification date 2026-12-22.

### Architecture and design

- Added the typed `themes` registry in `frontend/src/theme/themes.ts`. The IDs are `rose-atelier`, `sage-serenity`, and `noir-elegance`. Rose Atelier is the default.
- Each definition supplies semantic custom properties for page, raised, alternate, muted and inverse surfaces, primary, secondary, accent and inverse text, decorative accent, primary and secondary actions and hover states, borders, inputs, focus, overlay, shadow, font stacks, and weights. Tailwind maps these roles to utilities in `src/index.css`.
- `ThemeProvider` exposes `theme` and `setTheme` through `useTheme()`. It validates IDs, applies the selected custom properties and `data-theme` to the document root, updates the browser theme color and color scheme, and persists only the theme ID under `blush.theme`.
- The server and first client render both use the default state. A browser layout effect restores the saved value before the next paint. Invalid or inaccessible storage falls back to Rose Atelier, and switching remains available for the session if writes fail. The application is currently client-rendered.
- Replaced palette-specific utilities in the navigation, footer, buttons, badges, image fallbacks, service and package cards, offers, gallery, trust section, and enquiry form. Existing layouts and contact behavior remain unchanged. Instagram and WhatsApp glyph colors remain fixed to their brand colors.
- Rose Atelier uses Playfair Display and DM Sans, Sage Serenity uses Cormorant Garamond and Manrope, and Noir Elegance uses Bodoni Moda and Montserrat. Google Fonts supplies the requested weights with `display=swap`, preconnect hints, and local fallbacks. The external stylesheet is a render-blocking request and font availability depends on network access. No package was added.

### Files

- Created `frontend/src/theme/themes.ts`, `frontend/src/theme/ThemeProvider.tsx`, and `frontend/tests/themes.test.mjs`.
- Modified `frontend/index.html`, `frontend/package.json`, `frontend/README.md`, `frontend/src/App.tsx`, and `frontend/src/index.css`.
- Modified `frontend/src/components/Badge.tsx`, `Button.tsx`, `LocationCard.tsx`, `SocialLinks.tsx`, and `StudioImage.tsx`.
- Modified `frontend/src/components/layout/BrandMark.tsx`, `Footer.tsx`, and `Navbar.tsx`.
- Modified `frontend/src/components/sections/AppointmentEnquirySection.tsx`, `BridalPackagesSection.tsx`, `HeroSection.tsx`, `OffersSection.tsx`, `PortfolioSection.tsx`, `ServiceCard.tsx`, `ServicesSection.tsx`, and `TrustHighlightsSection.tsx`.
- Updated `PLAN.md` and appended this entry to `IMPLEMENTATION_LOG.md`. No project files were deleted. Temporary browser verification pages were removed.

### Verification

- `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, and `npm.cmd run build` passed in `frontend/`. The three automated tests cover the registry, storage behavior, and contrast thresholds.
- The build transformed 50 modules and emitted 268.85 kB JavaScript and 33.10 kB CSS, reported as 82.98 kB and 6.80 kB gzip.
- A temporary browser harness activated all three themes through the context API. Desktop and 390-pixel mobile previews were visually inspected. Computed styles confirmed the root colors, heading and body font stacks, and section surfaces. No horizontal overflow was detected in the desktop checks.
- Browser checks confirmed saved-theme restoration after reload, invalid-value fallback, and switching with storage unavailable. Service filtering, gallery filtering, lightbox Escape dismissal, and empty-form validation were exercised in Noir Elegance. No WhatsApp message was sent.
- A fresh application preview showed no console errors or warnings. A temporary harness produced a duplicate-root warning during a hot reload of the harness itself. The harness was removed.
- Contrast checks covered text on page, raised, alternate and muted surfaces, action and hover text, inverse text, input boundaries, and focus rings. Minimum tested text ratios were 4.71:1 for Rose, 5.31:1 for Sage, and 7.30:1 for Noir. Input border ratios were 3.55:1, 4.53:1, and 3.71:1 respectively. The lowest tested focus ratios were 5.07:1, 5.81:1, and 9.14:1.

### Remaining scope

The theme selector is intentionally reserved for a separately approved step. No deployment or contact integration changes were made. External font requests can fail or be blocked, in which case the configured fallback stacks are used.

## Step 03 — Interactive theme selector UI

Implementation and verification date 2026-12-22.

### Implementation

- Added a **Theme** button and a non-modal selection panel to the navbar. The panel shows each registered theme’s name, description, palette swatches, font samples, font names, and selected state.
- The panel reads theme definitions and tokens from `src/theme/themes.ts` and calls the existing `useTheme().setTheme` method. Theme descriptions were added to that registry. There is no separate theme state or storage mechanism.
- Selection updates the page and the selected indicator immediately. The panel stays open so visitors can compare themes.
- On desktop the panel sits beside the Theme control. On smaller screens the control remains beside the hamburger, outside the collapsible links. The menu and panel close each other. The panel fits the viewport and scrolls vertically on short screens.
- The navbar hides its secondary brand line below 440 pixels to preserve space for both controls. Desktop and mobile navigation lists share the same link rendering and follow their visual keyboard order.
- The trigger exposes `aria-expanded` and `aria-controls`. Theme buttons expose `aria-pressed` and descriptions. Escape closes the panel and returns focus to the trigger. Outside clicks and focus moving away close it without trapping focus.

### Files

- Created `frontend/src/components/layout/ThemeSelector.tsx`.
- Modified `frontend/src/components/layout/Navbar.tsx`, `frontend/src/components/layout/BrandMark.tsx`, `frontend/src/theme/themes.ts`, and `frontend/README.md`.
- Updated `PLAN.md` and appended this entry to `IMPLEMENTATION_LOG.md`. No project files were deleted.

### Verification

- `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, and `npm.cmd run build` passed from `frontend/`. The three existing automated tests passed.
- The production build transformed 51 modules and emitted 273.92 kB JavaScript and 33.67 kB CSS, reported as 84.17 kB and 7.01 kB gzip.
- Browser previews at 375, 768, and 1440 pixels confirmed that the selector remains visible, the panel fits, and all three themes update the page and selected indicator. Additional checks at 320 and 1024 pixels found no horizontal overflow. Screenshots were viewed for each theme on mobile and desktop.
- Browser checks covered reload persistence, keyboard tab order, Escape focus restoration, outside-click dismissal, mobile menu coordination, service filtering, gallery lightbox dismissal, and empty enquiry validation. The final preview reported no console errors or warnings. No WhatsApp message was sent.

### Limitations

- On short screens the panel scrolls vertically. Browser screenshots were reviewed during testing and were not committed as project assets.
- No deployment was performed. External font availability continues to depend on Google Fonts, with the existing local fallbacks.

## Step 04 — Marathi typography and restrained motion

Implementation and verification date 2026-12-24.

### Implementation

- Centralized the Marathi hero, About, Services, Bridal, Gallery, Client Reviews, appointment, and footer contact headlines in `frontend/src/config/business.ts`. English labels, descriptions, navigation, service names, prices, buttons, and form fields remain English.
- Applied Yatra One to the short hero headline, Tiro Devanagari Marathi to the general section headings, Rozha One to the bridal heading, and Kalam to the closing contact invitation. The Marathi nodes set `lang="mr"`. Only their Devanagari 400 styles are imported locally from Fontsource in `main.tsx`, with `font-display: swap`; existing English theme fonts still use Google Fonts. Modak is not used because its playful display character does not fit the premium direction.
- Added Motion for React to the frontend dependency manifest and lockfile. The shared `Reveal` component uses Motion's `useInView` once the element is 12% visible, with opacity and a 16px rise. Delays are capped at 240ms. Reduced-motion users see content immediately, and keyboard focus reveals an element immediately.
- Added a gentle 800ms hero image scale and short staged entrances for the hero copy and calls to action. Section headings, introduction content, service and bridal cards, gallery items, the enquiry form, reviews, and footer contact content receive restrained reveals. Cards use a small hover lift and press scale. Buttons, mobile navigation, and the theme panel keep short transitions.
- Kept three featured service examples and restored filtering for their Hair, Skin, and Makeup categories. Existing package pricing, gallery filters and keyboard lightbox, enquiry validation, WhatsApp handoff, social links, location links, theme controls, and environment configuration remain in place.
- Added React deduplication in Vite resolution so Motion's optional React peer resolves against the application's React instance in this workspace and during builds.

### Files

- Created `frontend/src/components/Reveal.tsx`.
- Modified `frontend/package.json`, `frontend/package-lock.json`, `frontend/vite.config.ts`, `frontend/src/main.tsx`, `frontend/src/config/business.ts`, `frontend/index.html`, `frontend/src/index.css`, `frontend/src/components/SectionHeading.tsx`, `frontend/src/components/Button.tsx`, `frontend/src/components/layout/Footer.tsx`, `frontend/src/components/layout/Navbar.tsx`, `frontend/src/components/layout/ThemeSelector.tsx`, the hero, introduction, services, bridal, portfolio, testimonials, and appointment sections, and `frontend/README.md`.
- The user-created root `package.json` and `package-lock.json` were left untouched. An initial offline install could not fetch uncached packages, and a normal frontend install was interrupted after waiting on registry access. The frontend manifest and lock include the required Fontsource and Motion dependencies; the local build resolves the packages already present in the workspace root.

### Verification

- `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd test -- --run` passed. All three existing automated tests passed. The first production build failed with 127 missing React exports while Vite resolved Motion from the root dependency tree; adding React deduplication fixed that resolution. The final production build passed with 512 modules transformed and emitted a 375.27 kB JavaScript entry (122.02 kB gzip), 37.27 kB CSS (7.72 kB gzip), and nine local font files. The build also emitted the default disallowing `robots.txt`.
- The local browser rendered the page and the Yatra One hero heading. The accessible content tree confirmed all Marathi section headings, the three featured services, and the preserved page sections. The Hair filter was exercised and correctly reduced the list to the Signature blowout card.
- The browser's system preference is `prefers-reduced-motion: reduce`; this verified the accessible reduced-motion path. The browser tool did not expose a preference override for testing motion-on scroll reveals, so those transitions were source-reviewed. The screenshot was captured at the browser's current wide viewport; a new set of mobile viewport screenshots was not captured for this iteration.
- No WhatsApp message was sent. No deployment was performed. The interrupted install means the final build used packages resolved from the parent workspace; the Vercel clean-install path is represented in the frontend manifest and lockfile but was not executed locally.

## Step 07 — Luxury gradient and hero treatment

Implementation date 2026-12-24.

### Implementation

- Added typed page, section, action, frame, and theme-swatch gradients to Rose Atelier, Sage Serenity, and Noir Elegance. Applied the page wash globally and section washes selectively; solid semantic surfaces remain in forms and controls.
- Replaced the theme selector's solid dots with full gradient swatches. Primary buttons now have a gentle gradient hover shift while retaining the existing press, focus, and reduced-motion behavior.
- Tightened the global section spacing and hero padding, adjusted the hero's desktop copy/image balance, and added a softly asymmetric arch frame with a theme gradient edge.
- Kept the existing hero image source for now. The newly added `frontend/public/images/landscape studio.jpg` is visibly watermarked with iStock attribution; the user chose to provide the licensed, unwatermarked original, so the preview was not embedded or altered.

### Verification

- `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, and `npm.cmd run build` all passed; all 3 theme tests passed.
- Browser review confirmed the gradient selector updates all three themes, Petit Formal Script is applied, and the page has no horizontal document overflow at a 320px CSS viewport. Reviewed the hero and theme panel at mobile and tablet-sized viewports; reduced-motion preference was active in the browser.
- `git diff --check` passed. Git reported only existing LF-to-CRLF normalization warnings for other modified files.
- Final hero image selection and crop verification remain pending the licensed, unwatermarked original.

## Step 08 — Gradient and motion refinement

Implementation date 2026-12-24.

### Implementation

- Expanded all three themes with page, header, hero, alternating section, card, action, display-text, frame, footer, and swatch gradients. Added gradient treatments to the full page rhythm and high-visibility cards while keeping form controls readable.
- Strengthened hero headline and image entrance, added a clipped arch reveal, card/section scroll reveals, gradient title accents, a slow ambient hero glow, and more visible hover/press feedback.
- Fixed `Reveal` so content remains hidden until it enters the viewport; it previously always animated toward visible immediately after mount. Keyboard focus still reveals content immediately, and reduced-motion visitors still see all content without entrance movement.
- The browser environment currently requests reduced motion, which intentionally suppresses entrance, hover, and ambient movement. The normal-motion experience still requires browser preview with that preference disabled.

### Verification

- Gradient contrast coverage was added for section/card text, CTA text, and the gradient hero display headline. All 4 theme tests passed after tuning the rose and sage display colors.
- `npm.cmd run typecheck`, `npm.cmd run lint`, all 4 theme tests, `npm.cmd run build`, and `git diff --check` passed.
- In browser no-preference emulation, offscreen reveal elements stayed at opacity 0 until scrolled into view, then transitioned to opacity 1. The ambient hero glow and all three theme gradient families were confirmed active.
- At a 320px CSS viewport, all three themes retained matching document/client widths with no horizontal page overflow. The native browser session requests reduced motion, so the preview used no-preference emulation to verify the motion choreography.
- Final hero photo selection and crop verification remain pending the licensed, unwatermarked original.

## Step 09 — Glass navbar and full-page reveals

Implementation date 2026-12-24.

### Implementation

- Applied a theme-aware translucent gradient and 22px backdrop blur/saturation to the sticky navbar, with an opaque gradient fallback for browsers without `backdrop-filter`.
- Added a short navbar entrance on landing/refresh and a gradient underline/lift hover and focus effect to every navigation link.
- Confirmed section headings, content cards, filters, service/portfolio details, appointment form, gallery dialog, and every footer group now reveal as they enter view. The hero and header animate on initial page load/refresh.
- Preserved keyboard-focus reveal and immediate readable content for reduced-motion visitors.

### Verification

- `npm.cmd run typecheck`, `npm.cmd run lint`, all 4 theme/contrast tests, `npm.cmd run build`, and `git diff --check` passed.
- Desktop browser test confirmed the glass blur, transparent theme gradient, nav underline/lift, and hero glow. All eight section headings and four footer reveal groups transitioned to visible when scrolled into view.
- Mobile test at a 320px CSS viewport confirmed no horizontal overflow and working navigation menu. Reduced-motion mode showed all reveal content immediately and kept the glass header.

## Step 10 — Navbar-only glass and typography spacing

Implementation date 2026-12-24.

### Implementation

- Kept backdrop blur and translucent glass strictly on the sticky navbar (and its mobile menu). Removed the ambient hero haze and removed blur filters from hero/reveal entrances so the hero remains a clear gradient surface and text stays crisp.
- Increased Petit Formal Script line-height to 1.28 to give its large ascenders and descenders more breathing room on wrapped lines.

### Verification

- Browser measurements at 320, 390, 768, 1024, and 1440 CSS pixels confirmed no page overflow, no hero sibling overlap, and no overlap between script headline line boxes.
- Computed styles confirmed navbar backdrop blur is active while hero backdrop/filter effects are `none`.
- Final typecheck, lint, tests, production build, and `git diff --check` are pending.

## Step 11 — Pop-up navigation hover treatment

Implementation date 2026-12-24.

### Implementation

- Removed the animated underline from navbar links so it no longer competes with or overlaps link text.
- Replaced it with a rounded surface tint, subtle lift, and soft shadow on hover and keyboard focus. Added modest horizontal spacing to desktop links so the pop-up surface reads clearly without changing the mobile touch target.
- Preserved reduced-motion handling and the existing frosted-glass navbar.

### Verification

- `npm.cmd run typecheck`, `npm.cmd run lint`, all 4 tests, `npm.cmd run build`, and `git diff --check` passed.
- Browser verification at a 320px CSS viewport showed no horizontal overflow. Keyboard navigation applied the pop-up focus treatment; the underline pseudo-element is absent, and reduced-motion mode removed the movement.

## Step 05 — English-only display copy

Implementation and verification date 2026-12-24.

### Implementation

- Replaced every Marathi display heading with concise English copy, including the hero, About, Services, Bridal, Gallery, Reviews, enquiry, featured bridal accent, and footer contact heading.
- Moved the content to the typed `sectionHeadings` configuration and applied the active theme's English display font to headings. Rose Atelier, Sage Serenity, and Noir Elegance keep their existing matching serif/sans typography pairs.
- Removed the four now-unused Devanagari Fontsource dependencies and imports from the frontend workspace. Existing root-level user package files were not changed.
- Preserved page sections, navigation, filters, gallery, theme switching, enquiry behavior, and motion behavior.

### Files

- Modified `frontend/src/config/business.ts`, `frontend/src/components/SectionHeading.tsx`, the hero, introduction, services, bridal, portfolio, testimonials, appointment, and footer components, `frontend/src/main.tsx`, `frontend/src/index.css`, `frontend/package.json`, `frontend/package-lock.json`, and `frontend/README.md`.

### Verification

- `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd test` passed; all three existing tests passed.
- `npm.cmd run build` passed, transforming 508 modules and emitting 374.70 kB JavaScript (121.71 kB gzip) and 36.04 kB CSS (7.48 kB gzip).
- A source and build-output scan found no Marathi/Devanagari text, old Marathi configuration names, or Fontsource Devanagari imports in the frontend.
- The supplied MIRELLE reference video is present in the user's Downloads folder but has not yet been reviewed. Media Player was minimized and browser local-file playback was blocked. The user indicated they would unminimize Media Player; design observations remain pending that review.

## Step 06 — Reference-inspired hero typography and motion

Implementation date 2026-12-24.

### Implementation

- Reviewed the MIRELLE video after the user moved it into the project `inspiration/` folder. Its salon page uses restrained editorial transitions while moving through the hero, testimonials, and FAQ; the existing shared reveal and card-motion system already follows that subtle direction.
- Added Petit Formal Script to the existing Google Fonts stylesheet and applied it to the hero tagline with a large responsive size and calligraphic fallback.
- Refined the hero headline entrance timing and added a soft fade to the existing image scale-in. Motion remains disabled for users who prefer reduced motion.
- Documented the hero font and motion behavior in the frontend README.

### Verification

- `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build`, and `git diff --check` passed. The three existing automated theme tests passed; the build transformed 508 modules.
- The refreshed local browser preview showed the script headline at 320px and 450px emulated widths. At 320px it wraps cleanly to three lines without horizontal overflow. The browser's reduced-motion preference was active, and the page rendered with the non-animated accessible path.
- No dependency or font package was added. The font is served by the existing Google Fonts integration.
