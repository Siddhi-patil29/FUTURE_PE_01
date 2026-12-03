import type { BusinessInput, ContentSectionKey, GeneratedCopy } from '../types/copycraft';
import { buildBusinessAnalysisPrompt } from '../prompts/business';
import { HOMEPAGE_PROMPT_TEMPLATE } from '../prompts/homepage';
import { SERVICES_PROMPT_TEMPLATE } from '../prompts/services';
import { CTA_PROMPT_TEMPLATE } from '../prompts/cta';
import { TONE_GUIDELINES, WHY_CHOOSE_US_PROMPT_TEMPLATE } from '../prompts/tone';

function parseJsonResponse(raw: string): unknown {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

function validateGeneratedCopy(data: unknown): GeneratedCopy {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid AI response format: expected a JSON object.');
  }
  const obj = data as Record<string, unknown>;
  const keys: ContentSectionKey[] = ['homepage', 'about', 'services', 'whyChooseUs', 'cta'];
  const result: GeneratedCopy = {
    homepage: '',
    about: '',
    services: '',
    whyChooseUs: '',
    cta: '',
  };

  for (const key of keys) {
    if (typeof obj[key] === 'string') {
      result[key] = obj[key] as string;
    } else if (obj[key] !== undefined && obj[key] !== null) {
      result[key] = JSON.stringify(obj[key], null, 2);
    }
  }

  if (!result.homepage && !result.about && !result.services && !result.whyChooseUs && !result.cta) {
    throw new Error('AI response did not contain any valid copy sections.');
  }

  return result;
}

export async function generateWebsiteCopy(input: BusinessInput): Promise<GeneratedCopy> {
  const businessContext = buildBusinessAnalysisPrompt(input);
  const toneGuide = TONE_GUIDELINES[input.tone];

  const prompt = `${businessContext}

TONE REQUIREMENT (${input.tone}):
${toneGuide}

SELECTED CONTENT SECTIONS:
${input.contentSelection.join(', ')}

INSTRUCTIONS:
Generate high-converting, website-ready copy strictly based on the supplied business details.
Never invent certifications, awards, years of experience, or customer statistics.
Only create urgency in CTAs if a genuine deadline, limited availability, or offer was supplied.

Return a valid JSON object with exactly these 5 string keys:
- "homepage": ${HOMEPAGE_PROMPT_TEMPLATE}
- "about": Compelling About Us story, mission, and customer commitment grounded in the supplied business details.
- "services": ${SERVICES_PROMPT_TEMPLATE}
- "whyChooseUs": ${WHY_CHOOSE_US_PROMPT_TEMPLATE}
- "cta": ${CTA_PROMPT_TEMPLATE}

Format each value as clean, readable, well-structured plain text with clear headings and bullet points.`;

  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt,
      systemInstruction:
        'You are CopyCraft AI, a senior brand strategist and conversion copywriter. Return ONLY valid JSON with keys: homepage, about, services, whyChooseUs, cta. Each value must be a well-formatted string.',
    }),
  });

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.error || `Generation failed with status ${response.status}`);
  }

  const parsed = parseJsonResponse(payload.text);
  return validateGeneratedCopy(parsed);
}

export async function regenerateSection(
  input: BusinessInput,
  section: ContentSectionKey,
  currentContent: string
): Promise<string> {
  const businessContext = buildBusinessAnalysisPrompt(input);
  const toneGuide = TONE_GUIDELINES[input.tone];

  const sectionInstructions: Record<ContentSectionKey, string> = {
    homepage: HOMEPAGE_PROMPT_TEMPLATE,
    about: 'Write a fresh, authentic About Us section grounded in the supplied business details.',
    services: SERVICES_PROMPT_TEMPLATE,
    whyChooseUs: WHY_CHOOSE_US_PROMPT_TEMPLATE,
    cta: CTA_PROMPT_TEMPLATE,
  };

  const prompt = `${businessContext}

TONE REQUIREMENT (${input.tone}):
${toneGuide}

TASK:
Regenerate ONLY the "${section}" section with a fresh angle while staying 100% faithful to the supplied business details.
${sectionInstructions[section]}

Previous version (for reference, create a distinct improved variation):
${currentContent.slice(0, 600)}

Return a valid JSON object with a single key "${section}" containing the new copy as a formatted string.`;

  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt,
      systemInstruction: `You are CopyCraft AI. Return ONLY valid JSON with a single string key "${section}".`,
    }),
  });

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.error || `Regeneration failed with status ${response.status}`);
  }

  const parsed = parseJsonResponse(payload.text) as Record<string, unknown>;
  if (typeof parsed[section] !== 'string' || !parsed[section].trim()) {
    throw new Error(`Invalid regenerated content for section "${section}".`);
  }

  return parsed[section];
}
