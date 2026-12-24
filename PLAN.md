# PLAN.md

# BLUSH — Product Development Plan

## 1. Product Overview

BLUSH is a reusable beauty business website solution designed for Indian beauty parlours, salons, spas, makeup studios, nail studios and beauty academies.

The first release is a frontend-only commercial demonstration.

The website should demonstrate how a professional online presence can help a beauty business showcase its services, build trust and receive customer enquiries.

The product will later be customized and sold to actual businesses.

## 2. Primary Goals

1. Create a premium and professional beauty business website.
2. Make the website mobile-first.
3. Build reusable and configurable components.
4. Support different beauty business categories.
5. Implement a functional WhatsApp appointment enquiry workflow.
6. Make business content easy to customize.
7. Keep the architecture ready for future backend integration.
8. Deploy a stable live demonstration for prospective clients.

## 3. Target Audience

Primary:
- Independent beauty parlours.
- Local beauty salons.
- Bridal makeup artists.
- Makeup studios.
- Unisex salons.

Secondary:
- Beauty academies.
- Nail studios.
- Spas.
- Skincare studios.

## 4. Initial Product Scope

### Core Website Sections

1. Navigation.
2. Hero section.
3. Business introduction.
4. Services and pricing.
5. Featured services.
6. Bridal packages.
7. Portfolio gallery.
8. About the business.
9. Team section.
10. Testimonials.
11. Special offers.
12. Frequently asked questions.
13. Contact section.
14. Footer.

### Functional Features

- Responsive navigation.
- Smooth section navigation.
- Service exploration.
- Service information.
- Pricing display.
- Gallery interaction.
- Appointment enquiry form.
- Date selection.
- Preferred time selection.
- Form validation.
- WhatsApp message generation.
- WhatsApp contact button.
- Google Maps link or embed.
- Social media links.

## 5. Product Configuration

Business information should be configurable.

Initial demo business:

Name: BLUSH Beauty Studio

This is fictional demo information, not a real client identity.

Configuration should support:

- Business name.
- Logo.
- Tagline.
- Business description.
- Phone number.
- WhatsApp number.
- Address.
- Opening hours.
- Business category.
- Services.
- Service pricing.
- Service duration.
- Bridal packages.
- Gallery images.
- Testimonials.
- Offers.
- Social media URLs.
- Enabled sections.
- Theme configuration.

Use realistic sample content and clearly distinguish demonstration content from real business information.

## 6. Development Phases

### PHASE 0 — Environment and Project Initialization

Status: Completed

Objectives:

- Inspect available development environment.
- Verify Node.js and npm versions.
- Initialize React with TypeScript and Vite.
- Configure Tailwind CSS.
- Configure ESLint.
- Configure TypeScript.
- Configure project scripts.
- Establish a clean source structure.
- Add environment variable example file.
- Add frontend README.
- Verify the development server.
- Verify production build.

Acceptance Criteria:

- [x] Project installs successfully.
- [x] Development server starts and serves the starter page over localhost.
- [x] Default minimal application entry point loads.
- [x] TypeScript compilation succeeds.
- [x] ESLint completes successfully.
- [x] Production build succeeds.
- [x] No unnecessary dependencies or application features were added.

Implementation notes:

- Frontend setup and usage instructions are documented in `frontend/README.md`.
- The available Node.js version is v23.6.0. npm reported an engine warning for `eslint-visitor-keys@5.0.1`, which declares support for Node 20.19, 22.13, or 24+. TypeScript, lint, build, and localhost development checks all passed on the detected environment.

### PHASE 1 — Product Foundation and Design System

Status: Completed

Objectives:

- Define colour tokens.
- Define typography.
- Define spacing.
- Define container widths.
- Define buttons.
- Define reusable UI primitives.
- Define responsive breakpoints.
- Establish a centralized demo image configuration and replacement workflow.
- Establish consistent design rules.

Acceptance Criteria:

- [x] Color, typography, spacing, layout, radius, shadow, breakpoint, and motion tokens are centralized in `frontend/src/index.css` and exposed through Tailwind CSS v4.
- [x] Reusable Button, Container, SectionHeading, Badge, and StudioImage primitives compile with typed APIs and accessible focus/disabled/image fallback behaviour.
- [x] Mobile-first sizing and container conventions are defined.
- [x] Demo images are centralized with meaningful alt text, photographer credits, and source pages; no image is presented as actual client work.
- [x] Four optimized local WebP assets exist, are copied into the production build, and return HTTP 200 from the dev server.
- [x] Design system and image replacement conventions are documented in `frontend/README.md`.
- [x] TypeScript, ESLint, and production build pass.

Implementation notes:

- Demo photography is stored as optimized local WebP files in `frontend/public/images/`; image roles and Unsplash source/photographer metadata are centralized in `frontend/src/config/images.ts`. The selected Unsplash photo pages identify the images as free under the Unsplash License; attribution is not required. People, marks, and artwork may have separate rights, so demo images must not imply endorsement or represent client work.
- No dependencies were added or removed for Phase 1.

### PHASE 2 — Main Website Structure

Status: Completed

Objectives:

- [x] Implement responsive desktop and mobile navigation.
- [x] Implement the homepage shell and hero section.
- [x] Implement a compact business introduction.
- [x] Implement a footer with safe optional contact details.
- [x] Centralize fictional business demo content and image references.
- [x] Keep navigation entries for later service/gallery sections visibly unavailable until implemented.

Acceptance Criteria:

- [x] The homepage, hero, introduction, and footer render with fictional demo content and local images.
- [x] Navigation links target existing page sections; mobile navigation opens, closes on selection, and closes with Escape.
- [x] Mobile and desktop layouts were reviewed at narrow, tablet-breakpoint, and desktop browser widths.
- [x] Services and Gallery are clearly disabled until their sections exist; no dead links or fake booking/contact controls are presented.
- [x] TypeScript, ESLint, production build, and development server checks pass.

Implementation notes:

- `frontend/src/config/business.ts` holds fictional BLUSH content and optional contact values. Empty client-specific details stay unpopulated and the footer explains that this is a demo.
- The page is composed by `HomePage` from the shared layout, hero, and introduction components. No service catalogue, real contact details, booking workflow, or WhatsApp integration was added in this phase.
- Four local WebP photos are used through the centralized image configuration. No dependencies were added for Phase 2.

### PHASE 3 — Services and Business Content

Status: Completed

Objectives:

- [x] Define typed service, package, offer, and contact configuration.
- [x] Add working Hair, Skin, Makeup, and Nails service filters.
- [x] Display illustrative service pricing and duration.
- [x] Add three bridal package examples with comparable inclusions.
- [x] Add an optional offers section.
- [x] Load telephone and WhatsApp contact values from Vite environment variables.
- [x] Connect navigation to implemented sections.

Acceptance Criteria:

- [x] The service catalogue, packages, and offer are read from typed configuration files.
- [x] Filtering updates the displayed services and announces the result count accessibly.
- [x] Fixed, starting-from, and consultation-required prices are represented; rupee values use Indian currency formatting.
- [x] Offers disappear when no offer entries are configured and the Offers nav link follows that state.
- [x] Missing or malformed contact environment values produce no telephone or WhatsApp link.
- [x] Mobile navigation, service category controls, card layout, and package cards were reviewed at mobile and desktop browser scales.
- [x] TypeScript, ESLint, production build, and localhost page/image checks pass.
- [x] `.env.local` is covered by the ignore pattern, `.env.example` remains included with placeholders, and a source scan found the configured contact number only in `.env.local`.

Implementation notes:

- Services are defined in `frontend/src/config/services.ts`, including category, pricing type, optional price, duration, image, featured status, and availability. Section components read the structured data and own only presentation and filter state.
- Bridal packages and the illustrative, inactive offer are centralized in `packages.ts` and `offers.ts`. All sample prices, terms, and validity details are labelled as demo content.
- `contact.ts` normalizes public Vite contact values before it creates `tel:` and direct `wa.me` links. The WhatsApp link does not generate a message or booking request. `.env.local` is ignored; `.env.example` contains placeholders.
- No dependencies were added. The workspace has no Git repository, so Git's index could not be inspected; the ignore pattern was checked directly and the configured number was found only in `.env.local`.

### PHASE 4 — Gallery and Trust Features

Status: Completed

Objectives:

- [x] Implement a configurable portfolio gallery with category filters.
- [x] Implement an accessible image lightbox with keyboard navigation and focus restoration.
- [x] Add clearly disclosed fictional testimonial examples.
- [x] Add configurable general business highlights.

Acceptance Criteria:

- [x] Gallery uses centralized local demo images and descriptive alternative text; editorial demo photos are not presented as BLUSH work.
- [x] Category filters display the matching gallery items and expose the selected state.
- [x] Gallery layout adapts at mobile widths without horizontal overflow.
- [x] Lightbox opens and closes, supports previous/next and arrow-key navigation, closes with Escape, and restores focus to the invoking image.
- [x] Sample testimonials are explicitly identified as fictional; no fabricated ratings, dates, photos, or credentials are shown.
- [x] Trust highlights are configuration-driven and the section handles an empty list.
- [x] Missing gallery images use the existing readable image fallback.
- [x] TypeScript, ESLint, production build, and development server checks pass; gallery filtering, lightbox keyboard behavior, focus restoration, mobile layout, and browser console were checked in the local preview.

Implementation notes:

- Gallery, testimonials, and trust content are in `frontend/src/config/gallery.ts`, `testimonials.ts`, and `trust.ts`; each section reads typed data without embedding client-specific claims in UI.
- The gallery reuses the four optimized local editorial WebP assets and existing `StudioImage` fallback. Replace the sample photos with authorized business portfolio images before client use.
- No dependencies were added. Team and social sections remain outside this phase's delivered scope and can be added when appropriate verified business data is available.

### PHASE 5 — Appointment Enquiry and WhatsApp

Status: Completed

Objectives:

- [x] Create a reusable appointment enquiry section.
- [x] Implement service, date, time, name, mobile number, and optional requirements inputs.
- [x] Add client-side validation and accessible feedback.
- [x] Generate a structured, encoded WhatsApp message from submitted values.
- [x] Use the centralized environment-based WhatsApp destination.
- [x] Connect existing appointment and enquiry calls to action.
- [x] Explain that the request is pending until the business confirms it.

Acceptance Criteria:

- [x] Empty, invalid Indian mobile, missing service/date/time, and past date values are rejected with field-associated errors and focus on the first invalid field.
- [x] A valid Indian mobile number is normalized to country-code digits, and service names, date, time, and optional requirements appear in the generated message.
- [x] The WhatsApp URL uses the configured contact and `encodeURIComponent`; missing or malformed contact configuration shows an error without opening a link.
- [x] The WhatsApp click-to-chat opens in a new tab with safe `noopener,noreferrer` settings and a visible fallback link; the visitor is told to review and send the prefilled message.
- [x] All existing enquiry calls to action target the single appointment form; mobile navigation reaches it and closes after selection.
- [x] Date and time controls prevent past dates and constrain preferred times to 9:00 AM–8:00 PM in half-hour increments.
- [x] The page does not persist or log customer form data and does not claim automatic appointment confirmation.
- [x] Layouts were checked at 375, 430, 768, 1366, and 1440 px with no horizontal overflow.
- [x] TypeScript, ESLint, and production build pass.

Implementation notes:

- `frontend/src/services/appointment.ts` contains mobile normalization, validation, message formatting, and click-to-chat URL generation. The reusable form lives in `AppointmentEnquirySection.tsx` and sources service options from `config/services.ts`.
- Browser checks covered empty form, invalid mobile, missing service/date/time, past date, invalid WhatsApp configuration, error focus, mobile navigation, and responsive widths. A valid synthetic submission opened the WhatsApp review page with the prefilled message; helper checks verified normalization, message fields, URL encoding/decoding, and missing configuration. No message was sent.
- The desktop navigation breakpoint moved to `lg` after a 768 px check found overflow at the former `md` breakpoint.
- No dependencies were added.

### PHASE 6 — Mobile Responsiveness and Quality Assurance

Status: Completed

Objectives:

- Test small mobile screens.
- Test standard mobile screens.
- Test tablets.
- Test laptops.
- Test desktop.
- Test all forms.
- Test navigation.
- Test images.
- Test accessibility.
- Test keyboard navigation.
- Test build and TypeScript.
- Fix identified issues.

Acceptance Criteria:

- [x] Responsive layouts were checked at 320, 375, 390, 430, 768, 820, 1024, 1280, 1366, 1440, and 1920 px with no horizontal overflow.
- [x] Mobile navigation opens, closes on selection and Escape, restores focus, and preserves logical keyboard tab order.
- [x] Service and gallery filters, lightbox keyboard and button controls, enquiry validation, and safe WhatsApp click-to-chat review flow work.
- [x] All 17 page images load successfully after scrolling through the page; no broken images or critical console errors were observed.
- [x] TypeScript, ESLint, and production build succeed.

Implementation notes:

- The narrow viewport audit found a forced 320 px minimum width that overflowed when the browser content area was narrower; the global minimum width was removed. Hero heading and CTA sizing were adjusted for 320 px and tablet widths, and bridal package cards use two columns on tablets before returning to three at large widths.
- Mobile navigation DOM order now follows keyboard focus order; Escape restores focus to the menu toggle. Lightbox focus restoration, arrow-key navigation, close and previous/next controls were checked.
- Chromium browser checks covered all listed viewport widths and interactions. Firefox and Lighthouse were unavailable in the environment, so no Firefox pass or Lighthouse scores are claimed. No automated test script is configured.
- Production output: JavaScript 259.42 kB (79.67 kB gzip), CSS 27.33 kB (6.07 kB gzip). No dependencies were added.

### PHASE 7 — SEO and Performance

Status: Completed

Objectives:

- Add page title.
- Add meta description.
- Add appropriate Open Graph metadata.
- Add semantic HTML.
- Add image alt text.
- Optimize images.
- Improve loading performance.
- Add branded favicon and safe social sharing metadata.
- Configure crawl controls and canonical URL for a verified production domain.
- Inspect image delivery and production bundle output.

Acceptance Criteria:

- [x] Fictional-demo title, description, viewport/theme, Open Graph and Twitter metadata are configured; default output stays noindex.
- [x] Verified HTTPS `SITE_URL` build configuration creates a canonical URL, indexable metadata, absolute social image metadata, `robots.txt`, and a homepage sitemap; invalid or missing configuration does not advertise a production domain.
- [x] Branded SVG favicon is present; no web manifest is added without an installable app requirement.
- [x] Semantic heading structure, image alt text, navigation links, and image loading behavior were inspected; the four WebP assets' dimensions and byte sizes were measured and documented.
- [x] No JSON-LD was added because the fictional demo lacks verified business identity and location data; no fake reviews or ratings are marked up.
- [x] TypeScript, ESLint, production build, both SEO output modes, and browser checks for navigation, service/gallery filters, lightbox, enquiry validation, and WhatsApp link generation pass. No WhatsApp message was sent.
- [x] Bundle output was measured and documented; Lighthouse was unavailable and no Lighthouse scores are claimed.

Implementation notes:

- `frontend/index.html` provides the fictional demo metadata and noindex default. The Vite SEO plugin reads build-only `SITE_URL`; a valid verified HTTPS origin generates canonical and social image URLs, `robots.txt`, and `sitemap.xml`. The unconfigured build retains noindex and disallows crawling.
- `frontend/src/config/images.ts` records intrinsic dimensions for the existing local WebP images, and `StudioImage` applies these dimensions to reduce layout shifts. The existing hero eager/high-priority behavior and default lazy loading were retained. No source asset was recompressed or replaced.
- No dependencies were added. Real-client structured data should wait for verified business identity, location, hours, and genuine eligible review information.

### PHASE 8 — Deployment and Demo Preparation

Status: Blocked — Vercel account authorization required

Objectives:

- Prepare production build.
- Deploy frontend.
- Verify production URL.
- Test on real mobile devices.
- Prepare demonstration walkthrough.
- Prepare screenshots.
- Prepare client customization checklist.

Acceptance Criteria:

- [x] Vercel static deployment configuration is prepared in `frontend/vercel.json` with Vite, `npm ci`, `npm run build`, and `dist` output.
- [x] Pre-deployment source audit confirms fictional demo identity, labelled fictional feedback and editorial imagery, no invented credentials/address/reviews, and no accidental source credentials.
- [x] Existing ignored demo contact variables were inspected without changing or disclosing their values; they match the values supplied earlier in this conversation.
- [x] `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd run build` pass locally; generated assets, SEO output, and production preview have been inspected.
- [ ] Existing Vercel account/projects and linkage confirmed; reuse an existing project or select an authorized deployment target.
- [ ] Production environment variables configured in Vercel and `SITE_URL` set to the actual assigned public HTTPS origin.
- [ ] Public deployment URL is live and mobile/desktop, asset, navigation, filter, lightbox, enquiry, WhatsApp handoff, HTTPS, and console checks pass.

Implementation notes:

- No `.vercel/project.json` or root Vercel configuration existed, and the Vercel CLI is not installed. The Vercel integration repeatedly returned an authorization request without account or project details, so no project was created, no environment variables were sent to Vercel, and no deployment URL is available yet.
- `frontend/README.md` documents the deployment procedure, frontend-only limits, environment variable handling, and real-client replacement checklist. Public deployment must retain the fictional demo disclosure.
- Phase 8 cannot be marked complete until Vercel authorization is available and the live deployment checks pass.

## 7. Future Product Roadmap

Not part of initial V1.

Potential future features:

- Spring Boot backend.
- PostgreSQL database.
- Admin dashboard.
- Admin authentication.
- Real appointment management.
- Availability and slot-conflict prevention.
- Customer records.
- Booking history.
- Automated reminders.
- UPI advance payment.
- Membership management.
- Loyalty programs.
- Multiple staff management.
- Multi-branch support.
- Beauty academy course management.
- Multi-language content management.

These features must be separately scoped before implementation.

## 8. Business Customization Strategy

The product should support client-specific customization through configuration and content.

Customization examples:

- Brand identity.
- Colour theme.
- Logo.
- Business photographs.
- Services and prices.
- Packages.
- Opening hours.
- Contact details.
- Social media.
- Business category.
- Optional sections.
- Language preferences.

Avoid creating an entirely separate application for every client unless there is a genuine architectural reason.

## 9. Current Development Rules

- Read AGENTS.md before starting work.
- Follow this plan in phase order.
- Do not skip acceptance criteria.
- Do not introduce backend functionality without approval.
- Do not mark unfinished work complete.
- Update phase status after verified completion.
- Document significant architectural changes.
- Preserve existing functionality.
- Test every meaningful implementation.

## 10. Current Project Status

Current Phase: PHASE 8 — Deployment and Demo Preparation (Blocked)

Completed:
- Product concept defined.
- Initial target market identified.
- Technology direction selected.
- Development documentation prepared.
- Phase 0 frontend environment initialized and verified.
- Phase 1 design system and image strategy implemented and verified.
- Phase 2 responsive website shell, hero, introduction, navigation, and footer implemented and verified.
- Phase 3 typed service catalogue and filters, bridal packages, optional offer, and environment-based contact links implemented and verified.
- Phase 4 configurable gallery and categories, accessible lightbox, fictional testimonial examples, and trust highlights implemented and verified.
- Phase 5 validated appointment enquiry, environment-configured WhatsApp message generation, and enquiry CTA integration implemented and verified.
- Phase 6 responsive, interaction, image-loading, keyboard, and production quality checks completed and documented.
- Phase 7 demo-safe SEO metadata, configurable production canonical/crawl files, image delivery audit, bundle measurements, and production browser checks completed and documented.

Pending:
- Vercel authorization, existing project discovery, deployment, production environment configuration, and public live QA.

Next Milestone:

Complete Phase 8 after Vercel account authorization, project discovery, production deployment, and live website QA.

---

## 11. Approved enhancement steps

- Step 00 — Completed. Baseline audit recorded in `IMPLEMENTATION_LOG.md`.
- Step 01 — Completed. Configured the location and social links, added the footer location card and brand icons, and verified the build and link behavior. Details and deployment limitations are recorded in `IMPLEMENTATION_LOG.md`.
- Step 02 — Completed. Added the typed global theme registry, semantic styling, typography, and validated persistence. TypeScript, lint, build, automated theme tests, and desktop and mobile browser checks passed. The visual selector remains a future step.
- Step 03 — Completed. Added the responsive navbar theme selector with palette and typography previews, keyboard interaction, and immediate switching through the existing theme provider. Browser checks and build verification passed.
- Step 04 — Completed. Added localized Marathi display typography and reduced-motion-aware reveals; details and verification are recorded in `IMPLEMENTATION_LOG.md`.
- Step 05 — Completed. Returned display copy to English and removed unused Devanagari fonts while preserving theme typography and motion; details and verification are recorded in `IMPLEMENTATION_LOG.md`.
- Step 06 — Completed. Applied Petit Formal Script to the responsive hero headline and refined the hero image/text entrance motion after reviewing the MIRELLE reference. Existing section reveals, restrained hover motion, and reduced-motion behavior are preserved; frontend checks passed.
- Step 07 — In progress. Added gradient theme tokens/previews, selective gradient surfaces, gradient CTA feedback, tighter spacing, and an arch-shaped hero frame; frontend checks and mobile/tablet browser review passed. Final hero photo integration and crop QA await the licensed, unwatermarked salon image.
- Step 08 — Completed. Strengthened the full-page gradient palette and motion choreography, fixed scroll reveals to wait for viewport entry, and added animated hero/image/heading effects with reduced-motion support. Contrast tests, no-preference browser motion review, 320px overflow checks, and frontend validation passed.
- Step 09 — Completed. Added theme-aware glassmorphism to the sticky navbar, hover/focus underline motion for each navigation link, navbar landing entrance, and scroll reveals for remaining service/gallery/footer content. Desktop/mobile and reduced-motion checks passed.
- Step 10 — Completed. Confined frosted glass to the navbar, removed blur/glow treatments from hero and reveal motion, and improved script headline line spacing. Browser measurements at 320, 390, 768, 1024, and 1440px show no horizontal overflow or overlapping hero text lines.
- Step 11 — Completed. Removed the navbar link underline and replaced it with a rounded tinted pop-up hover/focus treatment using a subtle lift and shadow. Preserved reduced-motion behavior and mobile navigation touch targets; see `IMPLEMENTATION_LOG.md` for validation.

End of development plan.
