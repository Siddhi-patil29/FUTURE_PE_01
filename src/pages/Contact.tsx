import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  CheckCircle2,
  Mail,
  Phone,
  Globe,
  ExternalLink,
  Code2,
  Sparkles,
} from 'lucide-react';

const ENQUIRY_TYPES = [
  'Website Copywriting Services',
  'Website Content Customisation',
  'AI Content Generation Support',
  'Business Collaboration',
  'Technical Support',
  'Internship or Project Enquiry',
  'Other',
] as const;

const BUSINESS_CATEGORIES = [
  '',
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

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  businessCategory: string;
  websiteUrl: string;
  enquiryType: string;
  subject: string;
  message: string;
  websiteTrap: string;
}

const INITIAL_STATE: ContactFormState = {
  fullName: '',
  email: '',
  phone: '',
  businessName: '',
  businessCategory: '',
  websiteUrl: '',
  enquiryType: 'Website Copywriting Services',
  subject: '',
  message: '',
  websiteTrap: '',
};

const CONTACT_INFO = {
  email: import.meta.env.VITE_CONTACT_EMAIL as string | undefined,
  enquiryEmail: import.meta.env.VITE_CONTACT_ENQUIRY_EMAIL as string | undefined,
  phone: import.meta.env.VITE_CONTACT_PHONE as string | undefined,
  linkedin: import.meta.env.VITE_CONTACT_LINKEDIN as string | undefined,
  github: import.meta.env.VITE_CONTACT_GITHUB as string | undefined,
};

export default function Contact() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const update = (key: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validate = (): string | null => {
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      return 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d\s\-()]{7,20}$/.test(form.phone.trim())) {
      return 'Please enter a valid phone number.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      return 'Please enter a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      return 'Please enter a message of at least 10 characters.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);
    setStatusNote(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry.');
      }

      setSuccessMessage(
        data.message ||
          'Thank you for contacting CopyCraft AI! Your enquiry has been received. We appreciate your interest and will get back to you soon.'
      );

      const notes: string[] = [];
      if (!data.storedInDatabase) {
        notes.push('Database storage is not yet configured (SUPABASE_URL / SUPABASE_ANON_KEY).');
      }
      if (!data.emailsSent) {
        notes.push('Email notifications are not yet configured (RESEND_API_KEY / ADMIN_EMAIL).');
      }
      if (notes.length > 0) {
        setStatusNote(notes.join(' '));
      }

      setForm(INITIAL_STATE);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasAnyContactInfo =
    Boolean(CONTACT_INFO.email) ||
    Boolean(CONTACT_INFO.enquiryEmail) ||
    Boolean(CONTACT_INFO.phone) ||
    Boolean(CONTACT_INFO.linkedin) ||
    Boolean(CONTACT_INFO.github);

  const inputClass =
    'w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#8857FF] focus:outline-none focus:ring-1 focus:ring-[#8857FF] dark:border-white/10 dark:bg-[#080B16]/80 dark:text-white dark:placeholder-[#A5AEC3]/50 transition-colors';

  const labelClass =
    'block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-[#A5AEC3] mb-1.5';

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-12"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#8857FF]/30 bg-[#8857FF]/10 px-3.5 py-1 text-xs font-semibold text-[#8857FF] dark:text-[#72E7FF] mb-4">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Contact CopyCraft AI</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
          Let&apos;s Create Something{' '}
          <span className="bg-gradient-to-r from-[#8857FF] to-[#45B8FF] bg-clip-text text-transparent">
            Exceptional Together.
          </span>
        </h1>
        <p className="mt-4 text-base text-slate-600 dark:text-[#A5AEC3]">
          Have a project in mind, need professional website content or want to explore how AI can
          help your business? We&apos;d love to hear from you.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={hasAnyContactInfo ? 'lg:col-span-8' : 'lg:col-span-12 max-w-3xl mx-auto w-full'}
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/90 p-6 sm:p-8 shadow-sm dark:shadow-none space-y-5"
          >
            {/* Honeypot field hidden from users */}
            <input
              type="text"
              name="websiteTrap"
              value={form.websiteTrap}
              onChange={(e) => update('websiteTrap', e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
              >
                {error}
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200 flex items-start gap-3"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-500" />
                <div>
                  <p className="font-semibold">{successMessage}</p>
                  {statusNote && <p className="mt-1 text-xs opacity-80">{statusNote}</p>}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className={labelClass}>
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={form.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="enquiryType" className={labelClass}>
                  Enquiry Type *
                </label>
                <select
                  id="enquiryType"
                  value={form.enquiryType}
                  onChange={(e) => update('enquiryType', e.target.value)}
                  className={inputClass}
                >
                  {ENQUIRY_TYPES.map((type) => (
                    <option
                      key={type}
                      value={type}
                      className="bg-white text-slate-900 dark:bg-[#101629] dark:text-white"
                    >
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone Number (Optional)
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="businessName" className={labelClass}>
                  Business Name (Optional)
                </label>
                <input
                  id="businessName"
                  type="text"
                  placeholder="Acme Studio"
                  value={form.businessName}
                  onChange={(e) => update('businessName', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="businessCategory" className={labelClass}>
                  Business Category (Optional)
                </label>
                <select
                  id="businessCategory"
                  value={form.businessCategory}
                  onChange={(e) => update('businessCategory', e.target.value)}
                  className={inputClass}
                >
                  {BUSINESS_CATEGORIES.map((cat) => (
                    <option
                      key={cat || 'none'}
                      value={cat}
                      className="bg-white text-slate-900 dark:bg-[#101629] dark:text-white"
                    >
                      {cat || 'Select category...'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="websiteUrl" className={labelClass}>
                  Website URL (Optional)
                </label>
                <input
                  id="websiteUrl"
                  type="url"
                  placeholder="https://example.com"
                  value={form.websiteUrl}
                  onChange={(e) => update('websiteUrl', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className={labelClass}>
                Subject *
              </label>
              <input
                id="subject"
                type="text"
                required
                placeholder="How can we help your business?"
                value={form.subject}
                onChange={(e) => update('subject', e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                Message *
              </label>
              <textarea
                id="message"
                rows={5}
                required
                placeholder="Tell us about your website goals, timeline, or enquiry..."
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8857FF] to-[#45B8FF] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#8857FF]/25 hover:brightness-110 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <Send className="h-4 w-4" />
              {isSubmitting ? 'Sending Enquiry...' : 'Send Enquiry'}
            </button>
          </form>
        </motion.div>

        {/* Configurable Contact Info Panel (only renders configured items) */}
        {hasAnyContactInfo && (
          <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/90 p-6 shadow-sm dark:shadow-none space-y-5">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Direct Channels
            </h2>

            {CONTACT_INFO.email && (
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-3 text-sm text-slate-600 hover:text-[#8857FF] dark:text-[#A5AEC3] dark:hover:text-[#72E7FF] transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            )}

            {CONTACT_INFO.enquiryEmail && (
              <a
                href={`mailto:${CONTACT_INFO.enquiryEmail}`}
                className="flex items-center gap-3 text-sm text-slate-600 hover:text-[#8857FF] dark:text-[#A5AEC3] dark:hover:text-[#72E7FF] transition-colors"
              >
                <Globe className="h-4 w-4 shrink-0" />
                <span>{CONTACT_INFO.enquiryEmail}</span>
              </a>
            )}

            {CONTACT_INFO.phone && (
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="flex items-center gap-3 text-sm text-slate-600 hover:text-[#8857FF] dark:text-[#A5AEC3] dark:hover:text-[#72E7FF] transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
            )}

            {CONTACT_INFO.linkedin && (
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-slate-600 hover:text-[#8857FF] dark:text-[#A5AEC3] dark:hover:text-[#72E7FF] transition-colors"
              >
                <ExternalLink className="h-4 w-4 shrink-0" />
                <span>LinkedIn</span>
              </a>
            )}

            {CONTACT_INFO.github && (
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-slate-600 hover:text-[#8857FF] dark:text-[#A5AEC3] dark:hover:text-[#72E7FF] transition-colors"
              >
                <Code2 className="h-4 w-4 shrink-0" />
                <span>GitHub Repository</span>
              </a>
            )}
          </aside>
        )}
      </div>
    </main>
  );
}
