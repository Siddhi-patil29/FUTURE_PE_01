import type { BusinessInput } from '../types/copycraft';

export const BUSINESS_ANALYSIS_PROMPT_TEMPLATE = `PROMPT 1: BUSINESS ANALYSIS
Analyze the supplied business details.
Identify:
- Business positioning
- Target audience
- Customer needs
- Main benefits
- Differentiators
- Suitable writing style
Do not invent unsupported information.`;

export function buildBusinessAnalysisPrompt(input: BusinessInput): string {
  return `Analyze the following business details without inventing any unsupported facts, awards, certifications, or statistics:
Business Name: ${input.businessName}
Category: ${input.category}
Location: ${input.location}
Description: ${input.description}
Services/Products: ${input.services}
Target Customers: ${input.targetCustomers}
Unique Selling Proposition (USP): ${input.usp}
Business Strengths: ${input.strengths}
Requested Tone: ${input.tone}`;
}
