# AGENTS.md

# BLUSH — Beauty Business Website Solution

## 1. Project Identity

Project Name: BLUSH

Project Type: Reusable, customizable beauty business website solution.

Primary Purpose:
Build a professional, premium-quality website solution for Indian beauty parlours, beauty salons, makeup studios, spas, nail studios and beauty academies.

This project is being developed as a real freelance business product. It is not a college assignment or a disposable portfolio template.

The product must be reusable across multiple clients with minimal code changes.

## 2. Business Objective

The website should help beauty businesses:

- Establish a professional online presence.
- Showcase their services and pricing.
- Display their work and portfolio.
- Promote bridal packages and special offers.
- Receive appointment enquiries.
- Connect customers through WhatsApp.
- Display business location and contact information.
- Build trust through testimonials and customer reviews.
- Generate enquiries for beauty courses and training when applicable.

The primary conversion goal is to turn website visitors into genuine customer enquiries.

## 3. Target Businesses

The product should support these business categories:

1. Traditional beauty parlours.
2. Premium beauty salons.
3. Unisex salons.
4. Bridal makeup studios.
5. Makeup artists.
6. Nail and beauty studios.
7. Spas and skincare studios.
8. Beauty academies and training institutes.

Not every business needs every section.

The website architecture must support configurable sections based on the client's business category.

## 4. Initial Technology Stack

Frontend:
- React
- TypeScript
- Vite
- Tailwind CSS

Additional technologies may be introduced only when there is a clear engineering requirement.

Initial version must be frontend-only.

Do not introduce a backend, database, authentication system or payment gateway during the initial implementation.

## 5. Development Philosophy

Follow these principles throughout development:

- Build a real, usable product.
- Prefer simple and maintainable architecture.
- Use reusable components.
- Use TypeScript properly.
- Keep business content separate from UI components.
- Avoid unnecessary dependencies.
- Avoid duplicated code.
- Keep components focused on a single responsibility.
- Write readable and predictable code.
- Use meaningful naming conventions.
- Handle loading, empty and error states where relevant.
- Prioritize responsive design.
- Validate functionality instead of assuming it works.

Do not over-engineer the initial version.

Do not implement features simply because they look impressive.

Every feature should provide actual value to the business or its customers.

## 6. Design and User Experience

Design Direction:

Premium, elegant, modern and welcoming.

Initial visual identity:

- Blush pink.
- Warm ivory.
- Soft beige.
- Muted rose.
- Deep brown or charcoal for text.
- Subtle gold accents where appropriate.

Avoid excessive pink gradients, excessive shadows, unnecessary glassmorphism and generic template-like layouts.

The design should look like a professionally designed commercial beauty brand.

Typography:
- Elegant display typography for headings.
- Clean and readable sans-serif typography for body text.

Images:
- Use high-quality, relevant beauty and salon photography.
- Avoid irrelevant stock imagery.
- Avoid stretched or distorted images.
- Use consistent image aspect ratios.
- Optimize images for web performance.
- Keep image sources replaceable for future clients.

## 7. Responsive Requirements

Mobile-first development is mandatory.

The website must work correctly on:

- Small mobile screens.
- Standard Android and iPhone screens.
- Tablets.
- Laptop screens.
- Desktop displays.

All navigation, forms, cards, images and buttons must adapt correctly.

Do not consider a page complete merely because it looks good on desktop.

## 8. Initial Functional Requirements

The initial product is expected to support:

- Responsive navigation.
- Homepage.
- Hero section.
- Services and pricing.
- Service categories.
- Bridal packages.
- Portfolio and gallery.
- About section.
- Team section where applicable.
- Testimonials.
- Special offers.
- Frequently asked questions.
- Contact information.
- Opening hours.
- Location and map integration.
- WhatsApp contact.
- Appointment enquiry form.
- Appointment message generation.
- Appropriate validation and user feedback.

Not all sections must be implemented in the first development stage.

Follow PLAN.md for implementation order.

## 9. Booking Behaviour

Initial booking is an enquiry workflow, not a real confirmed appointment system.

Expected workflow:

1. Customer selects a service.
2. Customer chooses a preferred date.
3. Customer chooses a preferred time.
4. Customer enters name and phone number.
5. Form validates the input.
6. Website generates a structured WhatsApp message.
7. Customer is redirected to WhatsApp.
8. Business owner confirms availability manually.

Never claim that an appointment is confirmed automatically.

Do not implement fake appointment persistence.

Do not expose private customer information in URLs unnecessarily.

## 10. Configurable Business Data

Business-specific information must be kept separate from UI implementation.

Examples:

- Business name.
- Logo.
- Tagline.
- Phone number.
- WhatsApp number.
- Address.
- Opening hours.
- Services.
- Prices.
- Service durations.
- Offers.
- Gallery images.
- Testimonials.
- Social media links.
- Business category.
- Enabled website sections.
- Language preferences.

Use appropriate TypeScript interfaces and structured data files.

Do not hardcode client information in multiple components.

The same codebase should support different salon businesses by changing configuration and content.

## 11. Future Client Customization

The architecture should eventually support:

- Different salon branding.
- Different colour themes.
- Different services and pricing.
- Different galleries.
- Different contact details.
- Marathi, Hindi and English content.
- Enabling or disabling optional sections.
- Different booking workflows.
- Beauty academy course enquiries.
- Unisex salon service categories.

Do not build a complicated multi-tenant platform in V1.

Keep the initial solution simple while allowing future expansion.

## 12. Engineering Standards

Before adding a dependency:

- Check whether the requirement can be handled using existing dependencies.
- Explain why the dependency is needed.
- Avoid installing unnecessary packages.

Before changing architecture:

- Inspect the existing implementation.
- Check whether existing components can be reused.
- Explain the reason for significant changes.

For every completed development task:

- Run the appropriate build command.
- Run available tests.
- Check TypeScript errors.
- Fix discovered errors.
- Report what was changed.
- Report what was tested.
- Clearly mention anything incomplete.

Never claim a feature is working without verification.

## 13. AI Agent Working Rules

Any AI coding agent working on this project must:

1. Read AGENTS.md before making changes.
2. Read PLAN.md before starting a development task.
3. Inspect the current project structure.
4. Understand existing implementations.
5. Preserve completed functionality.
6. Follow the existing architecture.
7. Avoid unnecessary rewrites.
8. Update documentation when architectural decisions change.
9. Update PLAN.md when a milestone is completed.
10. Never silently remove existing features.

If a requirement is unclear or conflicts with existing architecture, explain the issue before making a potentially destructive decision.

Do not invent requirements.

## 14. Git and Change Management

Use meaningful commits.

Suggested commit naming:

- chore: initialize frontend environment
- feat: add responsive navigation
- feat: implement homepage hero
- feat: add service catalogue
- feat: implement appointment enquiry
- fix: resolve mobile navigation issue
- refactor: improve reusable components

Do not overwrite unrelated user changes.

Do not commit secrets, API keys or private client information.

## 15. Security and Privacy

- Never hardcode API keys or secrets.
- Never commit environment secrets.
- Validate user input.
- Do not collect unnecessary personal information.
- Use official integration methods.
- Do not expose sensitive information in frontend source.

## 16. Scope Protection

Initial scope:

Frontend-only reusable beauty business website.

Out of scope until separately approved:

- Backend APIs.
- PostgreSQL.
- Admin authentication.
- Customer database.
- Real booking management.
- Payment processing.
- Automated WhatsApp messaging.
- Staff management.
- Inventory management.

These may be introduced in future paid product versions.

## 17. Definition of Done

A feature is complete only when:

- It meets its documented requirements.
- It works correctly.
- It is responsive.
- It has appropriate validation.
- It follows project architecture.
- It does not break existing features.
- Relevant build and tests pass.
- Its implementation is documented when necessary.

Quality and maintainability are more important than rushing to add features.

---

End of project instructions.