'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Building2, MapPin, Pencil, Plus, X } from 'lucide-react';
import { EmptyState, ErrorBanner } from '@/components/StateViews';
import { TableSkeleton } from '@/components/ui/Skeleton';
import { StatCard } from '@/components/ui/StatCard';
import { useToast } from '@/components/ui/Toast';
import { apiFetch, ApiError } from '@/lib/api';
import type { Facility } from '@/lib/types';
import { AdminShell } from './layout';

export default function AdminClinicsPage() {
  const { showToast } = useToast();
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [county, setCounty] = useState('');
  const [address, setAddress] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const loadFacilities = useCallback(async () => {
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
        showToast('Clinic updated.', 'success');
      } else {
        await apiFetch('/facilities', {
          method: 'POST',
          body: JSON.stringify({
            name: payload.name,
            county: payload.county,
            ...(address.trim() ? { address: address.trim() } : {}),
          }),
        });
        showToast('Clinic added.', 'success');
      }
      resetForm();
      await loadFacilities();
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Could not save clinic.';
      setFormError(msg);
      showToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  }

  const countiesCount = new Set(facilities.map((f) => f.county.toLowerCase())).size;

  return (
    <AdminShell
      title="Clinics & Facilities"
      description="Register and manage health facilities across Kenya"
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Registered Clinics"
            value={facilities.length}
            sublabel="Active health facilities"
            icon={Building2}
            accent="blue"
          />
          <StatCard
            label="Counties Covered"
            value={countiesCount}
            sublabel="Across Kenya"
            icon={MapPin}
            accent="teal"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs space-y-4 self-start"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#172033] flex items-center gap-2">
                <Plus className="h-4 w-4 text-[#1677E8]" aria-hidden="true" />
                {editingId ? 'Edit clinic' : 'Add clinic'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#687386] hover:text-[#172033]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Cancel
                </button>
              )}
            </div>

            {formError && <ErrorBanner message={formError} />}

            <div>
              <label htmlFor="fac-name" className="block text-xs font-medium text-[#687386]">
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
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
              />
            </div>

            <div>
              <label htmlFor="fac-county" className="block text-xs font-medium text-[#687386]">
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
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
              />
            </div>

            <div>
              <label htmlFor="fac-address" className="block text-xs font-medium text-[#687386]">
                Address <span className="font-normal">(optional)</span>
              </label>
              <input
                id="fac-address"
                type="text"
                maxLength={200}
                placeholder="Langata Rd, Kibera"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none focus:ring-2 focus:ring-[#1677E8]/15"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-[#1677E8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#125BB5] disabled:opacity-60"
            >
              {saving ? 'Saving...' : editingId ? 'Save changes' : 'Add clinic'}
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {error && <ErrorBanner message={error} onRetry={loadFacilities} />}

            {loading ? (
              <TableSkeleton rows={5} />
            ) : facilities.length === 0 ? (
              <EmptyState
                title="No clinics yet"
                description="Use the form on the left to add your first clinic."
              />
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-[#E5EAF0] bg-white shadow-2xs">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E5EAF0] bg-[#F5F7FA] text-xs font-semibold uppercase tracking-wide text-[#687386]">
                    <tr>
                      <th className="px-5 py-3.5">Clinic</th>
                      <th className="px-5 py-3.5">County</th>
                      <th className="px-5 py-3.5">Address</th>
                      <th className="px-5 py-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EAF0]">
                    {facilities.map((f) => (
                      <tr key={f.id} className="hover:bg-[#F5F7FA]/60">
                        <td className="px-5 py-3.5 font-semibold text-[#172033]">
                          <span className="inline-flex items-center gap-2">
                            <Building2
                              className="h-4 w-4 text-[#1677E8] shrink-0"
                              aria-hidden="true"
                            />
                            {f.name}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-[#172033]">{f.county}</td>
                        <td className="px-5 py-3.5 text-[#687386]">{f.address || '—'}</td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => startEdit(f)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#172033] hover:bg-[#F5F7FA]"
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
    </AdminShell>
  );
}
