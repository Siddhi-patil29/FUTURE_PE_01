import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ClipboardList, Sliders, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Enter Business Details',
    description:
      'Share your business name, category, location, services, target customers, and unique strengths.',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Select Writing Tone',
    description:
      'Choose from 6 tailored brand voices—Friendly, Professional, Confident, Elegant, Conversational, or Persuasive.',
    icon: Sliders,
  },
  {
    number: '03',
    title: 'Generate Website Content',
    description:
      'Our structured Gemini AI engine analyzes your positioning and crafts Homepage, About, Services, Why Choose Us, and CTA copy.',
    icon: Sparkles,
  },
  {
    number: '04',
    title: 'Edit, Copy and Publish',
    description:
      'Fine-tune any section in the live editor, regenerate individual tabs, and copy or export as .txt.',
    icon: CheckCircle2,
  },
];

export default function HowItWorks() {
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#8857FF] dark:text-[#72E7FF] mb-3">
          Simple 4-Step Workflow
        </p>
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          How{' '}
          <span className="bg-gradient-to-r from-[#8857FF] to-[#45B8FF] bg-clip-text text-transparent">
            CopyCraft AI
          </span>{' '}
          Works
        </h1>
        <p className="mt-4 text-slate-600 dark:text-[#A5AEC3]">
          Go from raw business notes to a complete, conversion-focused website copy suite in under
          two minutes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/85 p-6 shadow-sm dark:shadow-none flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display text-3xl font-extrabold text-[#8857FF]/60">
                    {step.number}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#8857FF]/15 to-[#45B8FF]/15 text-[#8857FF] dark:text-[#72E7FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5AEC3]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-14 text-center">
        <Link
          to="/generator"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8857FF] to-[#45B8FF] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#8857FF]/25 hover:brightness-110 transition-all"
        >
          Try the Generator Now
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
