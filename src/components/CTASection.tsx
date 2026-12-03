import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#141B30] via-[#101629] to-[#080B16] p-8 sm:p-14 text-center shadow-2xl"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#8857FF]/25 blur-[90px]" />

          <h2 className="relative font-display text-3xl font-extrabold text-white sm:text-4xl">
            Ready to Give Your Business a Stronger Voice?
          </h2>
          <p className="relative mt-4 max-w-xl mx-auto text-base text-[#A5AEC3]">
            Enter your business details, choose your tone, and generate complete website copy in
            seconds.
          </p>
          <div className="relative mt-8 flex justify-center">
            <Link
              to="/generator"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8857FF] to-[#45B8FF] px-8 py-4 text-base font-semibold text-white shadow-xl shadow-[#8857FF]/30 hover:brightness-110 active:scale-[0.98] transition-all"
            >
              Launch AI Copy Generator
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
