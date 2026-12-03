import type { WritingTone } from '../types/copycraft';

export const TONE_GUIDELINES: Record<WritingTone, string> = {
  Friendly: 'Warm, approachable and conversational.',
  Professional: 'Clear, trustworthy and business-oriented.',
  Confident: 'Direct, persuasive and benefit-focused.',
  Elegant: 'Refined, polished and sophisticated.',
  Conversational: 'Natural and human-sounding.',
  Persuasive: 'Customer-focused and action-oriented without manipulative language.',
};

export const WHY_CHOOSE_US_PROMPT_TEMPLATE = `PROMPT 4: WHY CHOOSE US
Explain why customers should choose this business.
Use actual supplied business strengths.
Build trust through clarity, transparency and relevant benefits.
Never invent certifications, awards, years of experience or customer statistics.`;
