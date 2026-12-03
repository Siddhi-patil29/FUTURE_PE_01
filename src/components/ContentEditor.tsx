import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Check,
  Download,
  RefreshCw,
  FileText,
  Sparkles,
} from 'lucide-react';
import type { ContentSectionKey, GeneratedCopy } from '../types/copycraft';
import { LoadingAnimation } from './LoadingAnimation';
import { downloadTextFile, formatCompleteWebsiteCopy } from '../utils/exportCopy';

const TABS: { key: ContentSectionKey; label: string }[] = [
  { key: 'homepage', label: 'Homepage' },
  { key: 'about', label: 'About' },
  { key: 'services', label: 'Services' },
  { key: 'whyChooseUs', label: 'Why Choose Us' },
  { key: 'cta', label: 'CTA' },
];

interface ContentEditorProps {
  businessName: string;
  copy: GeneratedCopy | null;
  onUpdateSection: (section: ContentSectionKey, value: string) => void;
  onRegenerateSection: (section: ContentSectionKey) => void;
  isLoading: boolean;
  regeneratingSection: ContentSectionKey | null;
  error: string | null;
}

export function ContentEditor({
  businessName,
  copy,
  onUpdateSection,
  onRegenerateSection,
  isLoading,
  regeneratingSection,
  error,
}: ContentEditorProps) {
  const [activeTab, setActiveTab] = useState<ContentSectionKey>('homepage');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadSection = () => {
    if (!copy) return;
    const slug = (businessName || 'copycraft').toLowerCase().replace(/\s+/g, '-');
    downloadTextFile(`${slug}-${activeTab}.txt`, copy[activeTab]);
  };

  const handleDownloadAll = () => {
    if (!copy) return;
    const slug = (businessName || 'copycraft').toLowerCase().replace(/\s+/g, '-');
    downloadTextFile(
      `${slug}-complete-website-copy.txt`,
      formatCompleteWebsiteCopy(businessName, copy)
    );
  };

  const handleCopyAll = async () => {
    if (!copy) return;
    await handleCopy(formatCompleteWebsiteCopy(businessName, copy), 'all');
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/90 p-6 shadow-sm dark:shadow-none backdrop-blur-md flex flex-col min-h-[580px]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Generated Website Copy
          </h2>
          <p className="text-xs text-slate-500 dark:text-[#A5AEC3]">
            Edit, regenerate, copy, or export your content
          </p>
        </div>

        {copy && !isLoading && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              {copiedKey === 'all' ? (
                <Check className="h-3.5 w-3.5 text-[#8857FF] dark:text-[#72E7FF]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedKey === 'all' ? 'Copied All!' : 'Copy All'}
            </button>
            <button
              type="button"
              onClick={handleDownloadAll}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#8857FF]/15 border border-[#8857FF]/40 px-3 py-1.5 text-xs font-medium text-[#8857FF] dark:bg-[#8857FF]/20 dark:text-[#72E7FF] hover:bg-[#8857FF]/25 transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download Complete Copy
            </button>
          </div>
        )}
      </div>

      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-200"
        >
          <p className="font-semibold">Generation Error</p>
          <p className="mt-1 text-xs opacity-90">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {isLoading ? (
        <div className="flex-1 flex items-center justify-center">
          <LoadingAnimation />
        </div>
      ) : !copy ? (
        /* Empty State */
        <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-[#8857FF] dark:border-white/10 dark:bg-white/5 dark:text-[#72E7FF]">
            <FileText className="h-8 w-8" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Your Copy Canvas Awaits
          </h3>
          <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-[#A5AEC3]">
            Fill in your business details on the left and click{' '}
            <span className="text-slate-900 dark:text-white font-medium">
              Generate Website Copy
            </span>{' '}
            to craft tailored, conversion-ready content.
          </p>
        </div>
      ) : (
        /* Editor Interface */
        <div className="mt-4 flex-1 flex flex-col">
          {/* Tabs */}
          <div
            className="flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-white/10 pb-3"
            role="tablist"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#8857FF] to-[#45B8FF] text-white shadow-md'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-[#A5AEC3] dark:hover:bg-white/5 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Section Toolbar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-500 dark:text-[#A5AEC3]">
              Character count:{' '}
              <strong className="text-slate-900 dark:text-white">
                {copy[activeTab].length.toLocaleString()}
              </strong>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onRegenerateSection(activeTab)}
                disabled={regeneratingSection === activeTab}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-[#A5AEC3] dark:hover:text-white dark:hover:bg-white/10 disabled:opacity-50 transition-colors cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${
                    regeneratingSection === activeTab
                      ? 'animate-spin text-[#8857FF] dark:text-[#72E7FF]'
                      : ''
                  }`}
                />
                {regeneratingSection === activeTab ? 'Regenerating...' : 'Regenerate'}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(copy[activeTab], activeTab)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-[#A5AEC3] dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                {copiedKey === activeTab ? (
                  <Check className="h-3.5 w-3.5 text-[#8857FF] dark:text-[#72E7FF]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedKey === activeTab ? 'Copied!' : 'Copy Section'}
              </button>

              <button
                type="button"
                onClick={handleDownloadSection}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-[#A5AEC3] dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </button>
            </div>
          </div>

          {/* Editable Textarea */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="mt-3 flex-1 flex flex-col"
            >
              <textarea
                aria-label={`${activeTab} copy editor`}
                value={copy[activeTab]}
                onChange={(e) => onUpdateSection(activeTab, e.target.value)}
                className="flex-1 min-h-[340px] w-full rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm leading-relaxed text-slate-900 focus:border-[#8857FF] focus:outline-none focus:ring-1 focus:ring-[#8857FF] dark:border-white/10 dark:bg-[#080B16]/80 dark:text-[#F8FAFC] resize-y"
              />
            </motion.div>
          </AnimatePresence>

          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-[#A5AEC3]">
            <Sparkles className="h-3.5 w-3.5 text-[#8857FF]" />
            <span>Tip: You can directly edit any text above before copying or downloading.</span>
          </div>
        </div>
      )}
    </div>
  );
}
