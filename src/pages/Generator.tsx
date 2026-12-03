import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { History, Trash2, MessageSquare } from 'lucide-react';
import { BusinessForm } from '../components/BusinessForm';
import { ContentEditor } from '../components/ContentEditor';
import type {
  BusinessInput,
  ContentSectionKey,
  GeneratedCopy,
  GenerationHistoryItem,
} from '../types/copycraft';
import { generateWebsiteCopy, regenerateSection } from '../services/aiGenerator';

const INITIAL_INPUT: BusinessInput = {
  businessName: '',
  category: 'Salon',
  location: '',
  description: '',
  services: '',
  targetCustomers: '',
  usp: '',
  strengths: '',
  tone: 'Professional',
  contentSelection: ['Complete Website Copy'],
};

const HISTORY_KEY = 'copycraft-generation-history';

export default function Generator() {
  const [input, setInput] = useState<BusinessInput>(INITIAL_INPUT);
  const [copy, setCopy] = useState<GeneratedCopy | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [regeneratingSection, setRegeneratingSection] = useState<ContentSectionKey | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [history, setHistory] = useState<GenerationHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 8)));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const validate = (): boolean => {
    if (!input.businessName.trim()) {
      setValidationError('Please enter your Business Name.');
      return false;
    }
    if (!input.location.trim()) {
      setValidationError('Please enter your Business Location.');
      return false;
    }
    if (!input.description.trim()) {
      setValidationError('Please provide a short Business Description.');
      return false;
    }
    if (!input.services.trim()) {
      setValidationError('Please list your Services or Products.');
      return false;
    }
    if (!input.targetCustomers.trim()) {
      setValidationError('Please specify your Target Customers.');
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleGenerate = async () => {
    if (!validate()) return;
    setIsLoading(true);
    setError(null);

    try {
      const result = await generateWebsiteCopy(input);
      setCopy(result);
      const item: GenerationHistoryItem = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        businessName: input.businessName,
        category: input.category,
        tone: input.tone,
        copy: result,
      };
      setHistory((prev) => [item, ...prev].slice(0, 8));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to generate website copy.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerateSection = async (section: ContentSectionKey) => {
    if (!copy) return;
    setRegeneratingSection(section);
    setError(null);

    try {
      const updated = await regenerateSection(input, section, copy[section]);
      setCopy((prev) => (prev ? { ...prev, [section]: updated } : prev));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : `Failed to regenerate ${section}.`);
    } finally {
      setRegeneratingSection(null);
    }
  };

  const handleUpdateSection = (section: ContentSectionKey, value: string) => {
    setCopy((prev) => (prev ? { ...prev, [section]: value } : prev));
  };

  const handleClear = () => {
    setInput(INITIAL_INPUT);
    setValidationError(null);
    setError(null);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            AI Copy{' '}
            <span className="bg-gradient-to-r from-[#8857FF] to-[#45B8FF] bg-clip-text text-transparent">
              Generator
            </span>
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-[#A5AEC3]">
            Complete your business profile on the left and generate tailored, website-ready copy.
          </p>
        </div>

        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#8857FF]/50 dark:border-white/10 dark:bg-[#141B30]/80 dark:text-[#72E7FF] transition-colors self-start sm:self-auto"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Need Custom Copy? Contact Our Team
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5">
          <BusinessForm
            value={input}
            onChange={setInput}
            onSubmit={handleGenerate}
            onClear={handleClear}
            isLoading={isLoading}
            validationError={validationError}
          />
        </div>

        <div className="lg:col-span-7">
          <ContentEditor
            businessName={input.businessName}
            copy={copy}
            onUpdateSection={handleUpdateSection}
            onRegenerateSection={handleRegenerateSection}
            isLoading={isLoading}
            regeneratingSection={regeneratingSection}
            error={error}
          />
        </div>
      </div>

      {/* Generation History */}
      {history.length > 0 && (
        <section className="mt-12 rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/70 p-6 shadow-sm dark:shadow-none">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-[#8857FF] dark:text-[#72E7FF]" />
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Recent Generations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setHistory([])}
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 dark:text-[#A5AEC3] dark:hover:text-red-300 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear History
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {history.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCopy(item.copy)}
                className="rounded-xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#080B16]/70 p-3.5 text-left hover:border-[#8857FF]/50 transition-all cursor-pointer"
              >
                <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                  {item.businessName}
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-[#A5AEC3]">
                  {item.category} &middot; {item.tone}
                </div>
                <div className="mt-1 text-[11px] text-[#8857FF] dark:text-[#72E7FF]">
                  {new Date(item.timestamp).toLocaleDateString()}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
