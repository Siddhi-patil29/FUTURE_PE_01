import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero3D = lazy(() => import('./Hero3D'));

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
      {/* Background ambient gradients */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#8857FF]/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 right-0 h-[400px] w-[400px] rounded-full bg-[#45B8FF]/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8857FF]/30 bg-[#8857FF]/10 px-4 py-1.5 text-xs font-semibold text-[#8857FF] dark:text-[#72E7FF]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Your Business. Your Voice. Your Website.</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Your Business Deserves{' '}
              <span className="bg-gradient-to-r from-[#8857FF] via-[#45B8FF] to-[#72E7FF] bg-clip-text text-transparent">
                Better Words.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-[#A5AEC3] max-w-xl mx-auto lg:mx-0">
              Transform business ideas into persuasive, professional and website-ready content with
              intelligent AI-powered copywriting.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/generator"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8857FF] to-[#45B8FF] px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-[#8857FF]/25 hover:shadow-[#8857FF]/45 hover:brightness-110 active:scale-[0.98] transition-all"
              >
                Start Creating Free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href="#features"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 transition-all"
              >
                Explore Features
              </a>
            </div>
          </motion.div>

          {/* Right 3D Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <Suspense
              fallback={
                <div className="flex h-[380px] sm:h-[440px] lg:h-[500px] items-center justify-center">
                  <div className="h-40 w-40 rounded-full bg-gradient-to-br from-[#8857FF]/30 to-[#45B8FF]/30 blur-xl animate-pulse" />
                </div>
              }
            >
              <Hero3D />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
