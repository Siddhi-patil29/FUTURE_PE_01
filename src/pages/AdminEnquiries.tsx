import { useState } from 'react';
import { Lock, Search, RefreshCw } from 'lucide-react';

interface EnquiryRecord {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  business_name: string | null;
  business_category: string | null;
  website_url: string | null;
  enquiry_type: string;
  subject: string;
  message: string;
  status: 'New' | 'In Progress' | 'Resolved';
  created_at: string;
}

export default function AdminEnquiries() {
  const [secret, setSecret] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);

  const fetchEnquiries = async (token: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin-enquiries', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed.');
      }
      setEnquiries(data.enquiries || []);
      setAuthenticated(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load enquiries.');
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: EnquiryRecord['status']) => {
    try {
      const res = await fetch('/api/admin-enquiries', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${secret}`,
        },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error('Failed to update status.');
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      if (selected?.id === id) setSelected({ ...selected, status });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not update status.');
    }
  };

  const filtered = enquiries.filter((item) => {
    const matchesSearch =
      item.full_name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || item.enquiry_type === typeFilter;
    return matchesSearch && matchesType;
  });

  if (!authenticated) {
    return (
      <main className="mx-auto max-w-md px-4 py-20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchEnquiries(secret);
          }}
          className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30]/90 p-7 shadow-sm space-y-4"
        >
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
            <Lock className="h-5 w-5 text-[#8857FF]" />
            <h1 className="font-display text-xl font-bold">Admin Enquiry Portal</h1>
          </div>
          <p className="text-xs text-slate-600 dark:text-[#A5AEC3]">
            Enter your server-configured <code>ADMIN_SECRET</code> to manage enquiries.
          </p>
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-300">
              {error}
            </div>
          )}
          <input
            type="password"
            required
            placeholder="Admin Secret"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-white/10 dark:bg-[#080B16] dark:text-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-[#8857FF] to-[#45B8FF] py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            {loading ? 'Verifying...' : 'Sign In'}
          </button>
        </form>
      </main>
    );
  }

  const uniqueTypes = ['All', ...Array.from(new Set(enquiries.map((e) => e.enquiry_type)))];

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Enquiry Management
        </h1>
        <button
          type="button"
          onClick={() => fetchEnquiries(secret)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-white cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by customer name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3.5 py-2 text-sm text-slate-900 dark:border-white/10 dark:bg-[#141B30] dark:text-white"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-white/10 dark:bg-[#141B30] dark:text-white"
        >
          {uniqueTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-3">
          {filtered.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-[#A5AEC3]">No matching enquiries.</p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="w-full text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-[#8857FF] dark:border-white/10 dark:bg-[#141B30] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-slate-900 dark:text-white">
                    {item.full_name}
                  </span>
                  <span className="rounded-full bg-[#8857FF]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#8857FF] dark:text-[#72E7FF]">
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-[#A5AEC3] mt-0.5">
                  {item.email} &middot; {item.enquiry_type}
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 truncate">
                  {item.subject}
                </p>
              </button>
            ))
          )}
        </div>

        <div className="lg:col-span-5">
          {selected ? (
            <div className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30] p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {selected.subject}
              </h2>
              <div className="text-xs text-slate-600 dark:text-[#A5AEC3] space-y-1">
                <p>
                  <strong>From:</strong> {selected.full_name} ({selected.email})
                </p>
                {selected.phone && (
                  <p>
                    <strong>Phone:</strong> {selected.phone}
                  </p>
                )}
                {selected.business_name && (
                  <p>
                    <strong>Business:</strong> {selected.business_name} (
                    {selected.business_category || 'N/A'})
                  </p>
                )}
                <p>
                  <strong>Type:</strong> {selected.enquiry_type}
                </p>
                <p>
                  <strong>Date:</strong> {new Date(selected.created_at).toLocaleString()}
                </p>
              </div>
              <p className="rounded-xl bg-slate-50 dark:bg-[#080B16] p-4 text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                {selected.message}
              </p>
              <div className="flex flex-wrap gap-2">
                {(['New', 'In Progress', 'Resolved'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateStatus(selected.id, st)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      selected.status === st
                        ? 'bg-[#8857FF] text-white'
                        : 'border border-slate-200 dark:border-white/10 text-slate-700 dark:text-[#A5AEC3]'
                    }`}
                  >
                    Mark as {st}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#141B30] p-6 text-sm text-slate-500 dark:text-[#A5AEC3]">
              Select an enquiry to view details and update status.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
