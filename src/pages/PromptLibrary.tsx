import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, BookOpen } from 'lucide-react';
import { BUSINESS_ANALYSIS_PROMPT_TEMPLATE } from '../prompts/business';
import { HOMEPAGE_PROMPT_TEMPLATE } from '../prompts/homepage';
import { SERVICES_PROMPT_TEMPLATE } from '../prompts/services';
import { CTA_PROMPT_TEMPLATE } from '../prompts/cta';
import { WHY_CHOOSE_US_PROMPT_TEMPLATE } from '../prompts/tone';

const PROMPTS = [
  {
    title: 'Business Analysis Prompt',
    description:
      'Extracts positioning, target audience, customer needs, and differentiators without inventing facts.',
    content: BUSINESS_ANALYSIS_PROMPT_TEMPLATE,
    example:
      'Positioning: Neighborhood specialty coffee roaster focused on ethically sourced single-origin beans.\nTarget Audience: Remote workers & local coffee enthusiasts.',
  },
  {
    title: 'Homepage Prompt',
    description:
      'Crafts a high-converting headline, subheading, value proposition, benefits, and primary CTA.',
    content: HOMEPAGE_PROMPT_TEMPLATE,
    example:
      'Headline: Craft Coffee, Roasted Fresh in Austin.\nSubheading: Ethically sourced beans, brewed to order for your daily ritual.',
  },
  {
    title: 'Services Prompt',
    description:
      'Turns each service into a problem-solution narrative with clear customer benefits.',
    content: SERVICES_PROMPT_TEMPLATE,
    example:
      'Service: Precision Balayage\nProblem Addressed: Harsh grow-out lines.\nBenefit: Sun-kissed, low-maintenance color tailored to your skin tone.',
  },
  {
    title: 'CTA Prompt',
    description:
      'Generates Contact, Booking, Enquiry, Location-based, and Offer-based calls to action.',
    content: CTA_PROMPT_TEMPLATE,
    example:
      'Booking CTA: Reserve Your Consultation Today\nLocation CTA: Visit Our Downtown Austin Studio',
  },
  {
    title: 'Trust Building Prompt',
    description:
      'Builds credibility using real business strengths—never fabricating awards or statistics.',
    content: WHY_CHOOSE_US_PROMPT_TEMPLATE,
    example:
      'Why Choose Us: Transparent pricing before every appointment, 1-on-1 consultations, and ammonia-free organic formulas.',
  },
  {
    title: 'Tone Adaptation Prompt',
    description:
      'Adapts copy across Friendly, Professional, Confident, Elegant, Conversational, and Persuasive.',
    content: `PROMPT 6: TONE ADAPTATION
Friendly: Warm, approachable and conversational.
Professional: Clear, trustworthy and business-oriented.
Confident: Direct, persuasive and benefit-focused.
Elegant: Refined, polished and sophisticated.
Conversational: Natural and human-sounding.
Persuasive: Customer-focused and action-oriented without manipulative language.`,
    example:
      'Elegant: "Experience tailored hair artistry in a serene, private studio."',
  },
];

export default function PromptLibrary() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (text: string, idx: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
      <div className="max-w-2xl mb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#8857FF]/30 bg-[#8857FF]/10 px-3.5 py-1 text-xs font-semibold text-[#8857FF] dark:text-[#72E7FF] mb-4">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Reusable Prompt Engineering</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Prompt{' '}
          <span className="bg-gradient-to-r from-[#8857FF] to-[#45B8FF] bg-clip-text text-transparent">
            Library
          </span>
        </h1>
        <p className="mt-3 text-slate-600 dark:text-[#A5AEC3]">
          Explore the structured prompts powering CopyCraft AI. Copy any prompt to reuse across
          your own projects and client workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROMPTS.map((item, idx) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/85 p-6 shadow-sm dark:shadow-none flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h2>
                <button
                  type="button"
                  onClick={() => handleCopy(item.content, idx)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-[#8857FF] hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-[#72E7FF] dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {copiedIndex === idx ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedIndex === idx ? 'Copied!' : 'Copy Prompt'}
                </button>
              </div>
              <p className="text-sm text-slate-600 dark:text-[#A5AEC3] mb-4">{item.description}</p>

              <pre className="rounded-xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#080B16]/90 p-3.5 text-xs text-slate-800 dark:text-[#F8FAFC] whitespace-pre-wrap font-mono leading-relaxed mb-4">
                {item.content}
              </pre>
            </div>

            <div className="rounded-xl border border-[#8857FF]/20 bg-[#8857FF]/5 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8857FF] dark:text-[#72E7FF] mb-1">
                Example Output
              </p>
              <p className="text-xs text-slate-700 dark:text-[#A5AEC3] whitespace-pre-line">
                {item.example}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </main>
  );
}
