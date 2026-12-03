import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function LoadingAnimation({ label = 'Crafting your website copy...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#8857FF] border-r-[#45B8FF]"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#8857FF]/25 to-[#45B8FF]/25 text-[#8857FF] dark:text-[#72E7FF]"
        >
          <Sparkles className="h-6 w-6" />
        </motion.div>
      </div>
      <p className="mt-5 font-display text-base font-semibold text-slate-900 dark:text-white">
        {label}
      </p>
      <p className="mt-1.5 text-xs text-slate-600 dark:text-[#A5AEC3]">
        Analyzing business positioning, audience needs, and selected tone
      </p>
    </div>
  );
}
