import { motion } from 'framer-motion';
import {
  Wand2,
  Sliders,
  Layers,
  ShieldCheck,
  Download,
  RefreshCw,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Wand2,
    title: 'Complete Website Copy',
    description:
      'Generate Homepage, About Us, Services, Why Choose Us, and CTA sections in one cohesive pass.',
  },
  {
    icon: Sliders,
    title: '6 Precision Brand Tones',
    description:
      'Switch seamlessly between Friendly, Professional, Confident, Elegant, Conversational, and Persuasive.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Fabricated Claims',
    description:
      'Grounded strictly in your supplied business strengths—never inventing fake awards, stats, or certifications.',
  },
  {
    icon: Layers,
    title: 'Interactive Section Editor',
    description:
      'Edit any generated section directly in the dashboard with live character counts and clean formatting.',
  },
  {
    icon: RefreshCw,
    title: 'One-Click Regeneration',
    description:
      'Want a fresh angle for your Homepage or CTAs? Regenerate individual sections without losing the rest.',
  },
  {
    icon: Download,
    title: 'Instant Copy & TXT Export',
    description:
      'Copy individual sections, copy all website copy at once, or download a formatted .txt file.',
  },
];

export function FeatureCards() {
  return (
    <section id="features" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8857FF] dark:text-[#72E7FF] mb-3">
            Intelligent Capabilities
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything You Need to Launch{' '}
            <span className="bg-gradient-to-r from-[#8857FF] to-[#45B8FF] bg-clip-text text-transparent">
              High-Converting Copy
            </span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-[#A5AEC3]">
            Built for founders, agencies, and local businesses that want clear, persuasive words
            without generic AI fluff.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
                className="group relative rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/80 p-7 shadow-sm dark:shadow-none backdrop-blur-md transition-all hover:border-[#8857FF]/50 hover:shadow-2xl hover:shadow-[#8857FF]/15"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#8857FF]/15 to-[#45B8FF]/15 text-[#8857FF] dark:text-[#72E7FF] ring-1 ring-slate-200 dark:ring-white/10 transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5AEC3]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
