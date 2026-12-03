import type {
  BusinessCategory,
  BusinessInput,
  ContentSelectionOption,
  WritingTone,
} from '../types/copycraft';
import { Sparkles, RotateCcw } from 'lucide-react';

const CATEGORIES: BusinessCategory[] = [
  'Salon',
  'Cafe',
  'Restaurant',
  'Healthcare Clinic',
  'Digital Marketing Agency',
  'Fitness Centre',
  'Automobile Service Centre',
  'Retail Store',
  'Educational Institute',
  'Other',
];

const TONES: { value: WritingTone; desc: string }[] = [
  { value: 'Friendly', desc: 'Warm & approachable' },
  { value: 'Professional', desc: 'Clear & trustworthy' },
  { value: 'Confident', desc: 'Direct & benefit-focused' },
  { value: 'Elegant', desc: 'Refined & sophisticated' },
  { value: 'Conversational', desc: 'Natural & human' },
  { value: 'Persuasive', desc: 'Action-oriented' },
];

const CONTENT_OPTIONS: ContentSelectionOption[] = [
  'Homepage',
  'About Us',
  'Services',
  'Why Choose Us',
  'Trust-building content',
  'CTA sections',
  'Complete Website Copy',
];

interface BusinessFormProps {
  value: BusinessInput;
  onChange: (next: BusinessInput) => void;
  onSubmit: () => void;
  onClear: () => void;
  isLoading: boolean;
  validationError: string | null;
}

export function BusinessForm({
  value,
  onChange,
  onSubmit,
  onClear,
  isLoading,
  validationError,
}: BusinessFormProps) {
  const updateField = <K extends keyof BusinessInput>(key: K, val: BusinessInput[K]) => {
    onChange({ ...value, [key]: val });
  };

  const toggleContentOption = (option: ContentSelectionOption) => {
    if (option === 'Complete Website Copy') {
      updateField('contentSelection', ['Complete Website Copy']);
      return;
    }
    const withoutComplete = value.contentSelection.filter((o) => o !== 'Complete Website Copy');
    const exists = withoutComplete.includes(option);
    const next = exists
      ? withoutComplete.filter((o) => o !== option)
      : [...withoutComplete, option];
    updateField('contentSelection', next.length > 0 ? next : ['Complete Website Copy']);
  };

  const inputClass =
    'w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#8857FF] focus:outline-none focus:ring-1 focus:ring-[#8857FF] dark:border-white/10 dark:bg-[#080B16]/80 dark:text-white dark:placeholder-[#A5AEC3]/50 transition-colors';

  const labelClass =
    'block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-[#A5AEC3] mb-1.5';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/90 p-6 shadow-sm dark:shadow-none backdrop-blur-md space-y-5"
    >
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Business Profile
          </h2>
          <p className="text-xs text-slate-500 dark:text-[#A5AEC3]">
            Tell us about your business to craft tailored copy
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-[#A5AEC3] dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear
        </button>
      </div>

      {validationError && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-700 dark:text-red-300"
        >
          {validationError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="businessName" className={labelClass}>
            1. Business Name *
          </label>
          <input
            id="businessName"
            type="text"
            required
            placeholder="e.g. Lumina Hair Studio"
            value={value.businessName}
            onChange={(e) => updateField('businessName', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="category" className={labelClass}>
            2. Business Category *
          </label>
          <select
            id="category"
            value={value.category}
            onChange={(e) => updateField('category', e.target.value as BusinessCategory)}
            className={inputClass}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-white text-slate-900 dark:bg-[#101629] dark:text-white">
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="location" className={labelClass}>
          3. Business Location *
        </label>
        <input
          id="location"
          type="text"
          required
          placeholder="e.g. Austin, Texas"
          value={value.location}
          onChange={(e) => updateField('location', e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          4. Business Description *
        </label>
        <textarea
          id="description"
          rows={3}
          required
          placeholder="Briefly describe what your business does and what makes it special..."
          value={value.description}
          onChange={(e) => updateField('description', e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="services" className={labelClass}>
          5. Services or Products *
        </label>
        <textarea
          id="services"
          rows={2}
          required
          placeholder="e.g. Precision haircuts, balayage coloring, keratin treatments..."
          value={value.services}
          onChange={(e) => updateField('services', e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="targetCustomers" className={labelClass}>
            6. Target Customers *
          </label>
          <input
            id="targetCustomers"
            type="text"
            required
            placeholder="e.g. Young professionals, brides"
            value={value.targetCustomers}
            onChange={(e) => updateField('targetCustomers', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="usp" className={labelClass}>
            7. Unique Selling Proposition
          </label>
          <input
            id="usp"
            type="text"
            placeholder="e.g. 100% organic, ammonia-free products"
            value={value.usp}
            onChange={(e) => updateField('usp', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="strengths" className={labelClass}>
          8. Business Strengths
        </label>
        <input
          id="strengths"
          type="text"
          placeholder="e.g. Personalized consultations, transparent pricing, calm studio"
          value={value.strengths}
          onChange={(e) => updateField('strengths', e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Tone Selection */}
      <div>
        <span className={labelClass}>Writing Tone</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {TONES.map((t) => {
            const selected = value.tone === t.value;
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => updateField('tone', t.value)}
                aria-pressed={selected}
                className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                  selected
                    ? 'border-[#8857FF] bg-[#8857FF]/15 text-slate-900 dark:bg-[#8857FF]/20 dark:text-white shadow-md shadow-[#8857FF]/15'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-[#080B16]/60 dark:text-[#A5AEC3] dark:hover:border-white/25 dark:hover:text-white'
                }`}
              >
                <div className="text-xs font-bold">{t.value}</div>
                <div className="text-[11px] opacity-80">{t.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Selection */}
      <div>
        <span className={labelClass}>Content Selection</span>
        <div className="flex flex-wrap gap-2">
          {CONTENT_OPTIONS.map((opt) => {
            const active = value.contentSelection.includes(opt);
            return (
              <button
                key={opt}
                type="button"
                onClick={() => toggleContentOption(opt)}
                aria-pressed={active}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-[#45B8FF] bg-[#45B8FF]/15 text-[#0284C7] dark:bg-[#45B8FF]/20 dark:text-[#72E7FF]'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900 dark:border-white/10 dark:bg-[#080B16]/60 dark:text-[#A5AEC3] dark:hover:text-white'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8857FF] to-[#45B8FF] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#8857FF]/25 hover:brightness-110 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
      >
        <Sparkles className="h-4 w-4" />
        {isLoading ? 'Generating Website Copy...' : 'Generate Website Copy'}
      </button>
    </form>
  );
}
