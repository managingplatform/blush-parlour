# BLUSH Luxury Visual Design and Motion Plan

## 1. Purpose

Define the visual and interaction direction for the next BLUSH frontend pass before changing application code. The goal is a polished, premium beauty-studio experience inspired by the supplied MIRELLE showcase, while keeping BLUSH's own brand, business data, accessibility, and reusable architecture.

This is an implementation plan, not a claim that the design has already been built. Do not copy the reference studio's identity, copy, imagery, or exact page composition.

## 2. Reference Direction

The supplied MIRELLE video is a filmed laptop walkthrough, so it does not expose exact CSS or animation timings. The visible direction is useful as a quality reference:

- Warm, editorial salon photography and calm, generous compositions.
- A page that feels considered as it moves from its opening view into reviews and FAQ content.
- Small functional contact affordances that remain easy to find.
- Motion that supports the content and feels smooth, rather than constant decorative movement.

Apply that language to BLUSH using its existing sections and Motion setup. Prefer elegant reveal timing, refined image treatment, tactile controls, and intentional gradient accents over copying the video frame-for-frame.

## 3. Current Project Baseline

- `frontend/src/pages/HomePage.tsx` already composes the navbar, hero, introduction, services, bridal packages, offers, gallery, testimonials, trust highlights, enquiry form, and footer. Preserve this useful content and its order unless a later visual review shows a concrete reason to adjust it.
- `frontend/src/components/sections/HeroSection.tsx` already has staggered hero content and a Motion-driven image entrance. The hero heading currently uses Petit Formal Script.
- `frontend/src/components/Reveal.tsx` provides one-time section/card reveals, modest hover and press motion, focus reveal, and reduced-motion handling. Confirm that the reveal target stays hidden until its observer reports it in view.
- `frontend/src/theme/themes.ts` defines Rose Atelier, Sage Serenity, and Noir Elegance with semantic solid-color tokens and theme-specific gradients. `frontend/src/components/layout/ThemeSelector.tsx` previews those themes with gradient swatches.
- `frontend/src/components/StudioImage.tsx` centralizes responsive images and fallback behavior. `frontend/src/config/images.ts` centralizes image URLs, dimensions, and alt text.

Retain the existing theme IDs, storage behavior, contact flows, section content, image fallback, keyboard interactions, and demo disclosures. Extend the existing components rather than introducing a second design system or another animation dependency.

## 4. Photo Asset Prerequisite

The user has added `frontend/public/images/landscape studio.jpg`. It is a landscape salon image, but it visibly contains an iStock watermark and credit. The user chose to provide the licensed, unwatermarked original; do not embed this preview or attempt to remove its watermark. The existing four WebPs are editorial demo images and must not be presented as a photo of the real BLUSH salon.

When the licensed original is provided, confirm its intrinsic width and height, the subject's focal point, and approved alt text. Keep the approved asset in `frontend/public/images/`, register it in `frontend/src/config/images.ts`, and use it in the hero. Do not invent a salon photograph, silently substitute the skincare image, or crop out a meaningful subject.

## 5. Design North Star

**Mood:** modern Indian beauty studio, editorial, warm, confident, intimate, and luxurious.

**Visual hierarchy:**

1. The studio identity and oversized Petit Formal Script hero message.
2. The real salon landscape photo in a distinctive, intentional frame.
3. One clear appointment-enquiry action and one quieter discovery action.
4. Services, bridal work, portfolio, genuine trust content, and contact details.

**Space discipline:** use the existing wide container (about 80rem maximum), responsive gutters, a consistent spacing scale, and content-led section heights. Do not force a viewport-height hero on short devices, add large empty bands, or repeat decorative content that competes with the business information.

## 6. Page Layout and Component Direction

### Navigation

- Keep the sticky navigation and current links.
- Use a compact header: target about 68–76px tall on desktop and 60–68px on mobile, including its interactive controls.
- Use a theme-aware glass surface: translucent gradient fill, strong backdrop blur/saturation, and a quiet border/shadow. Provide a solid fallback where backdrop filters are unsupported; preserve text and focus contrast.
- Animate the header into place on landing/refresh. Give every navigation link a rounded tinted surface, a slight lift, and a soft shadow on hover/focus; do not use an underline that can collide with the label. Keep the enquiry action visually distinct.
- Keep the gradient-theme control adjacent to the existing mobile menu control. The theme panel must remain keyboard-operable and usable on short screens.

### Hero

- Desktop: use the existing centered wide container and a two-column composition, approximately 42% copy / 58% image. Align the copy with the image's visual center; avoid a large top gap.
- Mobile: stack the message, description, CTAs, then the landscape image. Keep the primary enquiry action visible before the image and avoid overflow at 320px.
- Keep Petit Formal Script as the hero's display face. Target roughly 48–56px on small screens and 80–104px on wide displays, tuned against the real phrase and actual font metrics. Keep the support copy around 16–18px and CTA controls at least 44px high.
- Use a calm copy stack: compact eyebrow, script headline, concise support copy, primary enquiry CTA, secondary page-discovery CTA. Avoid adding extra hero badges or claims that are not verified.
- Use the confirmed salon image as a landscape crop. Prefer an elegant arch-like or softly asymmetric frame with rounded lower corners, not a generic rectangle or a novelty blob. Preserve the subject's focal point at every breakpoint.
- Add a thin muted-gold or theme-accent outline/offset frame and a low-contrast shadow only if they enhance separation without looking like a card stack.
- Keep hero image dimensions reserved to prevent layout shift and retain the high-priority loading behavior for the visible hero asset.

### Content sections

- Preserve the current section order and purpose.
- Use consistent section padding: approximately `clamp(4rem, 7vw, 7rem)` vertically, with tighter spacing between related content blocks.
- Give each section a clear heading, description where useful, and aligned content width. Avoid centering every section if left-aligned text improves scanning.
- Let photography, service/package cards, gallery, testimonials, and enquiry form carry the content; do not add decorative blocks solely to fill space.
- Use section-specific background treatments sparingly: a quiet theme gradient behind a key editorial section, with the remaining surfaces mostly calm and readable.

### Theme selection

- Change the theme panel from solid color dots to **three gradient palette previews**, with theme name, short description, and selected state still visible.
- Keep current theme IDs and persistence unless a separate migration is required.
- Extend the typed theme definitions with semantic gradient tokens such as page wash, section wash, CTA, and image frame. Continue to provide solid surface/text/action tokens for controls, forms, and contrast-sensitive content.
- Theme examples to refine with the actual UI:
  - **Rose Atelier:** warm ivory → blush → muted rose, with subtle champagne-gold detail.
  - **Sage Serenity:** warm cream → soft sage → muted olive, with a restrained brushed-gold detail.
  - **Noir Elegance:** charcoal → espresso → antique gold, with light text and deliberate contrast.
- Use rich but readable layered gradients across the page, section transitions, cards, CTAs, and footer. Keep text/form surfaces accessible and avoid animated color cycling or frosted/blurred treatments outside the navbar.

## 7. Motion Choreography

Use the existing `motion/react` and `Reveal` patterns. Keep motion short, purposeful, and consistent; exact values should be tuned in the running browser rather than treated as fixed design truth.

### First landing

1. The glass navigation enters from above while the hero eyebrow/brand label fades into place.
2. Petit Formal Script headline reveals with opacity and a small upward movement; an optional short blur-to-sharp treatment may be tested only if it remains crisp and performs well.
3. Supporting copy and CTAs follow in a short stagger (about 80–140ms between groups).
4. The landscape hero photo fades in with a restrained scale settle (about 1.03–1.05 to 1.0) and a soft mask/clip reveal if it does not cause cropping or layout issues.
5. Finish the entrance within roughly 0.9–1.2 seconds; do not keep the hero moving after it settles.

### Scroll reveals

- Keep one-time opacity + vertical/scale reveals for all meaningful section content, cards, and footer groups, with child stagger capped around 200–240ms. The target must remain hidden before entering the viewport, then settle crisply.
- Use the reveal to introduce an entire group or card row; do not animate every sentence independently.
- Do not hide meaningful content when IntersectionObserver is unavailable, when the visitor navigates by keyboard, or when reduced motion is enabled.
- Avoid scroll-jacking, large parallax offsets, bouncing elements, and repeating attention-seeking loops.

### Click, hover, and theme feedback

- Buttons: visible color/gradient shift, subtle shadow or highlight, and a small press response (about 0.98 scale) with a 120–180ms transition.
- Navigation and filters: clear selected/hover states with a lift, tint, or border transition. Navigation uses a rounded pop-up hover/focus treatment rather than an underline. Do not rely on color alone for selected state.
- Theme cards: show the complete gradient swatch, selected check/outline, and a concise crossfade when the theme changes.
- Image cards: retain a very small lift or image scale on hover-capable pointers only; no hover-only meaning on touch screens.
- All interactive controls retain visible focus, generous touch targets, and reduced-motion-safe behavior.

### Accessibility and performance

- Respect `prefers-reduced-motion` for the landing sequence, scroll reveals, hover effects, and theme transitions.
- Keep text readable over every gradient; use opaque or sufficiently solid surfaces behind paragraphs, controls, and form fields.
- Prefer transforms and opacity. Avoid animating layout dimensions, giant blur filters, or large background gradients on every frame.
- Ensure the page stays usable if the Google Font or photo fails to load.

## 8. Proposed Implementation Sequence

1. **Confirm the photo asset.** Locate the user's landscape salon photo, confirm crop/alt text/dimensions, and register it in the image configuration.
2. **Design the gradient tokens.** Extend the typed theme registry and add carefully limited static gradient layers for all three themes. Check text, control, and focus contrast before using them in layouts.
3. **Update the theme selector.** Replace solid dots with gradient swatches and verify selected state, keyboard behavior, mobile layout, and stored-theme restoration remain intact.
4. **Recompose the hero.** Use the confirmed salon photo, landscape aspect ratio, asymmetric luxury frame, clean copy stack, and measured responsive sizing while preserving the enquiry CTA.
5. **Tune motion and click feedback.** Refine the hero entrance, section reveal cadence, button presses, and card feedback using the existing Motion setup.
6. **Polish spacing and backgrounds.** Apply gradients selectively to hero/section transitions, remove dead space, preserve the current content, and inspect all sections in the full page.
7. **Verify and document.** Run typecheck, lint, tests, and build; inspect theme and responsive states, reduced motion, focus/keyboard flow, image crop, and console output. Update the implementation log and `PLAN.md` only after the work is actually complete.

## 9. Acceptance Criteria

- The real user-provided landscape salon photo appears in the hero with its subject framed correctly on mobile and desktop.
- The hero retains Petit Formal Script, clear hierarchy, working enquiry/discovery actions, and no horizontal overflow at 320px, 360px, 390px, tablet, laptop, and wide desktop widths.
- Each theme selection displays a gradient preview and applies its corresponding page/section/CTA/frame gradients while preserving readable solid surfaces and clear text contrast.
- The navbar glass surface is legible over the hero; navbar links animate on hover/focus.
- The landing/refresh entrance and all section reveals, hover, click, and theme feedback feel polished without delaying interaction or causing layout shift.
- Reduced-motion visitors receive an immediate, readable page without reveal content being hidden.
- Navigation, theme selection, filters, gallery, appointment form, WhatsApp enquiry handoff, and other existing behaviors continue to work.
- TypeScript, lint, tests, production build, and browser console checks pass. No unrequested dependency, backend, or persistent customer data is introduced.

## 10. Explicit Non-Goals

- Do not implement backend, authentication, saved bookings, payments, or automated WhatsApp messaging.
- Do not add autoplay video, constant animated gradients, scroll-jacking, or motion that interferes with reading.
- Do not replace real business information with invented claims, reviews, credentials, or imagery.
- Do not remove existing homepage sections or change the booking enquiry into a confirmed appointment.

---

The gradient theme, layout, and motion work may proceed now. Final hero-photo integration and crop QA remain pending the licensed, unwatermarked original.
