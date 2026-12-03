import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Cpu, Layers, Sparkles, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#8857FF]/30 bg-[#8857FF]/10 px-3.5 py-1 text-xs font-semibold text-[#8857FF] dark:text-[#72E7FF] mb-4">
          <Sparkles className="h-3.5 w-3.5" />
          <span>About the Project</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Built for{' '}
          <span className="bg-gradient-to-r from-[#8857FF] to-[#45B8FF] bg-clip-text text-transparent">
            Authentic Brand Voices
          </span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#A5AEC3]">
          CopyCraft AI is a production-grade AI website copywriting platform designed to help
          businesses, agencies, and founders turn their real strengths into clear, persuasive
          website copy—without generic templates or fabricated claims.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/85 p-6 shadow-sm dark:shadow-none">
          <Shield className="h-6 w-6 text-[#8857FF] dark:text-[#72E7FF] mb-4" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
            Truthful &amp; Grounded
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#A5AEC3] leading-relaxed">
            Our prompts strictly forbid inventing awards, certifications, years of experience, or
            fake urgency. Every word is anchored in your actual business profile.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/85 p-6 shadow-sm dark:shadow-none">
          <Cpu className="h-6 w-6 text-[#8857FF] mb-4" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
            Secure AI Architecture
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#A5AEC3] leading-relaxed">
            Powered by Google Gemini through a secure server-side API route. API keys are never
            exposed to the browser.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/85 p-6 shadow-sm dark:shadow-none">
          <Layers className="h-6 w-6 text-[#45B8FF] mb-4" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
            Modern Web Stack
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#A5AEC3] leading-relaxed">
            Crafted with React, TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber for
            a responsive, accessible, and fluid experience.
          </p>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="mt-14 rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/85 p-8 text-center shadow-sm dark:shadow-none">
        <p className="text-base font-semibold text-slate-900 dark:text-white">
          Have a business project in mind? Let&apos;s discuss how CopyCraft AI can help.
        </p>
        <div className="mt-5">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8857FF] to-[#45B8FF] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8857FF]/25 hover:brightness-110 transition-all"
          >
            Contact Our Team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
