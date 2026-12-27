'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Clock, Pencil, UserPlus, X } from 'lucide-react';
import { ScheduleManager } from '@/components/ScheduleManager';
import { EmptyState, ErrorBanner, LoadingState } from '@/components/StateViews';
import { apiFetch, ApiError } from '@/lib/api';
import type { AdminStaffMember, Facility } from '@/lib/types';

const PHONE_REGEX = /^\+254[17]\d{8}$/;

export default function AdminStaffPage() {
  const [staff, setStaff] = useState<AdminStaffMember[]>([]);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Add worker form
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [facilityId, setFacilityId] = useState('');
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Edit title inline
  const [editingStaff, setEditingStaff] = useState<AdminStaffMember | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Manage hours for selected worker
  const [hoursStaff, setHoursStaff] = useState<AdminStaffMember | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [staffData, facData] = await Promise.all([
        apiFetch<AdminStaffMember[]>('/staff'),
        apiFetch<Facility[]>('/facilities', { auth: false }),
      ]);
      setStaff(staffData);
      setFacilities(facData);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load workers.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadAll();
    }, 0);
    return () => clearTimeout(id);
  }, [loadAll]);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    const trimmedPhone = phone.trim();
    if (!PHONE_REGEX.test(trimmedPhone)) {
      setFormError('Phone must be +2547XXXXXXXX or +2541XXXXXXXX.');
      return;
    }
    if (password.length < 8) {
      setFormError('Password must be at least 8 characters.');
      return;
    }

    setSaving(true);
    try {
      await apiFetch('/staff', {
        method: 'POST',
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: trimmedPhone,
          password,
          facilityId,
          ...(title.trim() ? { title: title.trim() } : {}),
        }),
      });
      setFullName('');
      setPhone('');
      setPassword('');
      setTitle('');
      await loadAll();
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : 'Could not add worker.');
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleActive(member: AdminStaffMember) {
    setUpdatingId(member.id);
    setError(null);
    try {
      await apiFetch(`/staff/${member.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive: !member.isActive }),
      });
      await loadAll();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not update worker status.');
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleSaveTitle(e: FormEvent) {
    e.preventDefault();
    if (!editingStaff) return;
    setUpdatingId(editingStaff.id);
    setError(null);
    try {
      await apiFetch(`/staff/${editingStaff.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ title: editTitle.trim() }),
      });
      setEditingStaff(null);
      await loadAll();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not update worker title.');
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Workers &amp; Hours</h1>
        <p className="mt-1 text-sm text-slate-600">
          Add healthcare workers to clinics, manage their status, and configure their weekly hours.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Add Worker Form */}
        <form
          onSubmit={handleCreate}
          className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 self-start"
        >
          <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <UserPlus className="h-4 w-4 text-teal-700" aria-hidden="true" />
            Add worker
          </h2>

          {formError && <ErrorBanner message={formError} />}

          <div>
            <label htmlFor="st-fac" className="block text-xs font-medium text-slate-700">
              Clinic
            </label>
            <select
              id="st-fac"
              required
              value={facilityId}
              onChange={(e) => setFacilityId(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            >
              <option value="">Select a clinic...</option>
              {facilities.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.county})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="st-name" className="block text-xs font-medium text-slate-700">
              Full name
            </label>
            <input
              id="st-name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              placeholder="Dr. Grace Mwangi"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="st-title" className="block text-xs font-medium text-slate-700">
              Title <span className="font-normal text-slate-500">(optional)</span>
            </label>
            <input
              id="st-title"
              type="text"
              maxLength={100}
              placeholder="Clinical Officer"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="st-phone" className="block text-xs font-medium text-slate-700">
              Phone number
            </label>
            <input
              id="st-phone"
              type="tel"
              required
              placeholder="+254712345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="st-pass" className="block text-xs font-medium text-slate-700">
              Temporary password
            </label>
            <input
              id="st-pass"
              type="password"
              required
              minLength={8}
              maxLength={128}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving || facilities.length === 0}
            className="w-full rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
          >
            {saving ? 'Adding worker...' : 'Add worker'}
          </button>
        </form>

        {/* Workers List + Hours */}
        <div className="lg:col-span-2 space-y-6">
          {error && <ErrorBanner message={error} onRetry={loadAll} />}

          {editingStaff && (
            <form
              onSubmit={handleSaveTitle}
              className="flex flex-wrap items-end gap-3 rounded-xl border border-teal-200 bg-teal-50/40 p-4"
            >
              <div className="flex-1 min-w-[200px]">
                <label htmlFor="edit-title" className="block text-xs font-medium text-slate-800">
                  Edit title for {editingStaff.fullName}
                </label>
                <input
                  id="edit-title"
                  type="text"
                  maxLength={100}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
                />
              </div>
              <button
                type="submit"
                disabled={updatingId === editingStaff.id}
                className="rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                Save title
              </button>
              <button
                type="button"
                onClick={() => setEditingStaff(null)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700"
              >
                Cancel
              </button>
            </form>
          )}

          {loading ? (
            <LoadingState label="Loading workers..." />
          ) : staff.length === 0 ? (
            <EmptyState
              title="No workers yet"
              description="Add a clinic first, then add healthcare workers using the form."
            />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Worker</th>
                    <th className="px-4 py-3">Clinic</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {staff.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-900">{m.fullName}</p>
                        <p className="text-xs text-slate-600">
                          {m.title || 'No title'} • {m.user.phone}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {m.facility.name}
                        <span className="block text-xs text-slate-500">{m.facility.county}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                            m.isActive
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                              : 'border-slate-300 bg-slate-100 text-slate-700'
                          }`}
                        >
                          {m.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setHoursStaff(m)}
                            className="inline-flex items-center gap-1 rounded-lg border border-teal-700 px-2.5 py-1 text-xs font-medium text-teal-800 hover:bg-teal-50"
                          >
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            Hours
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingStaff(m);
                              setEditTitle(m.title ?? '');
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            Title
                          </button>
                          <button
                            type="button"
                            disabled={updatingId === m.id}
                            onClick={() => handleToggleActive(m)}
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                          >
                            {m.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {hoursStaff && (
            <section
              aria-labelledby="worker-hours-heading"
              className="rounded-xl border border-slate-200 bg-slate-100/60 p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 id="worker-hours-heading" className="text-lg font-semibold text-slate-900">
                  Hours for {hoursStaff.fullName}
                </h2>
                <button
                  type="button"
                  onClick={() => setHoursStaff(null)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Close
                </button>
              </div>
              <ScheduleManager staffId={hoursStaff.id} staffName={hoursStaff.fullName} />
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
