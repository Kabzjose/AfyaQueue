'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Building2, Pencil, Plus, X } from 'lucide-react';
import { EmptyState, ErrorBanner, LoadingState } from '@/components/StateViews';
import { apiFetch, ApiError } from '@/lib/api';
import type { Facility } from '@/lib/types';

export default function AdminClinicsPage() {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Add / edit form
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [county, setCounty] = useState('');
  const [address, setAddress] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const loadFacilities = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch<Facility[]>('/facilities', { auth: false });
      setFacilities(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load clinics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadFacilities();
    }, 0);
    return () => clearTimeout(id);
  }, [loadFacilities]);

  function startEdit(f: Facility) {
    setEditingId(f.id);
    setName(f.name);
    setCounty(f.county);
    setAddress(f.address ?? '');
    setFormError(null);
  }

  function resetForm() {
    setEditingId(null);
    setName('');
    setCounty('');
    setAddress('');
    setFormError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setSaving(true);

    const payload = {
      name: name.trim(),
      county: county.trim(),
      ...(address.trim() ? { address: address.trim() } : { address: '' }),
    };

    try {
      if (editingId) {
        await apiFetch(`/facilities/${editingId}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch('/facilities', {
          method: 'POST',
          body: JSON.stringify({
            name: payload.name,
            county: payload.county,
            ...(address.trim() ? { address: address.trim() } : {}),
          }),
        });
      }
      resetForm();
      await loadFacilities();
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : 'Could not save clinic.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Clinics</h1>
        <p className="mt-1 text-sm text-slate-600">
          Add and update health facilities across Kenya.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 self-start"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Plus className="h-4 w-4 text-teal-700" aria-hidden="true" />
              {editingId ? 'Edit clinic' : 'Add clinic'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Cancel
              </button>
            )}
          </div>

          {formError && <ErrorBanner message={formError} />}

          <div>
            <label htmlFor="fac-name" className="block text-xs font-medium text-slate-700">
              Clinic name
            </label>
            <input
              id="fac-name"
              type="text"
              required
              minLength={2}
              maxLength={120}
              placeholder="Kibera South Health Centre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            />
          </div>

          <div>
            <label htmlFor="fac-county" className="block text-xs font-medium text-slate-700">
              County
            </label>
            <input
              id="fac-county"
              type="text"
              required
              minLength={2}
              maxLength={80}
              placeholder="Nairobi"
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            />
          </div>

          <div>
            <label htmlFor="fac-address" className="block text-xs font-medium text-slate-700">
              Address <span className="font-normal text-slate-500">(optional)</span>
            </label>
            <input
              id="fac-address"
              type="text"
              maxLength={200}
              placeholder="Langata Rd, Kibera"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            {saving ? 'Saving...' : editingId ? 'Save changes' : 'Add clinic'}
          </button>
        </form>

        <div className="lg:col-span-2 space-y-3">
          {error && <ErrorBanner message={error} onRetry={loadFacilities} />}

          {loading ? (
            <LoadingState label="Loading clinics..." />
          ) : facilities.length === 0 ? (
            <EmptyState
              title="No clinics yet"
              description="Use the form on the left to add your first clinic."
            />
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Clinic</th>
                    <th className="px-4 py-3">County</th>
                    <th className="px-4 py-3">Address</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {facilities.map((f) => (
                    <tr key={f.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium text-slate-900">
                        <span className="inline-flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                          {f.name}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{f.county}</td>
                      <td className="px-4 py-3 text-slate-600">{f.address || '—'}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => startEdit(f)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
