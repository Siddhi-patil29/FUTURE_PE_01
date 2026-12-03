# CopyCraft AI — Prompt Engineering Architecture

CopyCraft AI uses a modular, 6-part structured prompt system located in `src/prompts/`:

1. **Business Analysis (`business.ts`)**: Extracts positioning, target audience, customer needs, and differentiators strictly from user input.
2. **Homepage (`homepage.ts`)**: Generates headline, subheading, introduction, value proposition, 3–5 benefits, and primary CTA.
3. **Services (`services.ts`)**: Maps each service to a customer problem, tangible benefit, and supporting CTA.
4. **Why Choose Us (`tone.ts`)**: Builds trust using supplied strengths without fabricating awards, certifications, or statistics.
5. **CTA Generator (`cta.ts`)**: Produces Contact, Booking, Enquiry, Location-based, and Offer-based CTAs.
6. **Tone Adaptation (`tone.ts`)**: Enforces Friendly, Professional, Confident, Elegant, Conversational, or Persuasive voice.
