'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Clock, Pencil, UserCheck, UserPlus, Users, X } from 'lucide-react';
import { ScheduleManager } from '@/components/ScheduleManager';
import { EmptyState, ErrorBanner } from '@/components/StateViews';
import { ConfirmDialog } from '@/components/ui/Modal';
import { TableSkeleton } from '@/components/ui/Skeleton';
import { StatCard } from '@/components/ui/StatCard';
import { useToast } from '@/components/ui/Toast';
import { apiFetch, ApiError } from '@/lib/api';
import type { AdminStaffMember, Facility } from '@/lib/types';
import { AdminShell } from '../layout';

const PHONE_REGEX = /^\+254[17]\d{8}$/;

export default function AdminStaffPage() {
  const { showToast } = useToast();
  const [staff, setStaff] = useState<AdminStaffMember[]>([]);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [facilityId, setFacilityId] = useState('');
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [editingStaff, setEditingStaff] = useState<AdminStaffMember | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmToggleMember, setConfirmToggleMember] = useState<AdminStaffMember | null>(null);

  const [hoursStaff, setHoursStaff] = useState<AdminStaffMember | null>(null);

  const loadAll = useCallback(async () => {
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
      showToast(`Added worker ${fullName.trim()}.`, 'success');
      setFullName('');
      setPhone('');
      setPassword('');
      setTitle('');
      await loadAll();
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Could not add worker.';
      setFormError(msg);
      showToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmToggle() {
    if (!confirmToggleMember) return;
    setUpdatingId(confirmToggleMember.id);
    try {
      await apiFetch(`/staff/${confirmToggleMember.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive: !confirmToggleMember.isActive }),
      });
      showToast(
        `${confirmToggleMember.fullName} ${confirmToggleMember.isActive ? 'deactivated' : 'activated'}.`,
        'info',
      );
      setConfirmToggleMember(null);
      await loadAll();
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not update worker status.', 'error');
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleSaveTitle(e: FormEvent) {
    e.preventDefault();
    if (!editingStaff) return;
    setUpdatingId(editingStaff.id);
    try {
      await apiFetch(`/staff/${editingStaff.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ title: editTitle.trim() }),
      });
      showToast('Worker title updated.', 'success');
      setEditingStaff(null);
      await loadAll();
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not update worker title.', 'error');
    } finally {
      setUpdatingId(null);
    }
  }

  const activeCount = staff.filter((s) => s.isActive).length;

  return (
    <AdminShell
      title="Workers & Hours"
      description="Add healthcare workers to clinics, manage status, and configure weekly schedules"
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Total Workers"
            value={staff.length}
            sublabel="Registered clinical staff"
            icon={Users}
            accent="blue"
          />
          <StatCard
            label="Active Workers"
            value={activeCount}
            sublabel="Available for booking & queue"
            icon={UserCheck}
            accent="green"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <form
            onSubmit={handleCreate}
            className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs space-y-4 self-start"
          >
            <h2 className="text-base font-semibold text-[#172033] flex items-center gap-2">
              <UserPlus className="h-4 w-4 text-[#1677E8]" aria-hidden="true" />
              Add worker
            </h2>

            {formError && <ErrorBanner message={formError} />}

            <div>
              <label htmlFor="st-fac" className="block text-xs font-medium text-[#687386]">
                Clinic
              </label>
              <select
                id="st-fac"
                required
                value={facilityId}
                onChange={(e) => setFacilityId(e.target.value)}
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#1677E8] focus:outline-none"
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
              <label htmlFor="st-name" className="block text-xs font-medium text-[#687386]">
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
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033]"
              />
            </div>

            <div>
              <label htmlFor="st-title" className="block text-xs font-medium text-[#687386]">
                Title <span className="font-normal">(optional)</span>
              </label>
              <input
                id="st-title"
                type="text"
                maxLength={100}
                placeholder="Clinical Officer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033]"
              />
            </div>

            <div>
              <label htmlFor="st-phone" className="block text-xs font-medium text-[#687386]">
                Phone number
              </label>
              <input
                id="st-phone"
                type="tel"
                required
                placeholder="+254712345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033]"
              />
            </div>

            <div>
              <label htmlFor="st-pass" className="block text-xs font-medium text-[#687386]">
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
                className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#172033]"
              />
            </div>

            <button
              type="submit"
              disabled={saving || facilities.length === 0}
              className="w-full rounded-xl bg-[#1677E8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#125BB5] disabled:opacity-60"
            >
              {saving ? 'Adding worker...' : 'Add worker'}
            </button>
          </form>

          <div className="lg:col-span-2 space-y-6">
            {error && <ErrorBanner message={error} onRetry={loadAll} />}

            {editingStaff && (
              <form
                onSubmit={handleSaveTitle}
                className="flex flex-wrap items-end gap-3 rounded-2xl border border-[#1677E8]/30 bg-[#EAF3FF] p-4"
              >
                <div className="flex-1 min-w-[200px]">
                  <label htmlFor="edit-title" className="block text-xs font-semibold text-[#172033]">
                    Edit title for {editingStaff.fullName}
                  </label>
                  <input
                    id="edit-title"
                    type="text"
                    maxLength={100}
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#172033]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={updatingId === editingStaff.id}
                  className="rounded-xl bg-[#1677E8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#125BB5]"
                >
                  Save title
                </button>
                <button
                  type="button"
                  onClick={() => setEditingStaff(null)}
                  className="rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2 text-xs font-medium text-[#172033]"
                >
                  Cancel
                </button>
              </form>
            )}

            {loading ? (
              <TableSkeleton rows={5} />
            ) : staff.length === 0 ? (
              <EmptyState
                title="No workers yet"
                description="Add a clinic first, then add healthcare workers using the form."
              />
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-[#E5EAF0] bg-white shadow-2xs">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E5EAF0] bg-[#F5F7FA] text-xs font-semibold uppercase tracking-wide text-[#687386]">
                    <tr>
                      <th className="px-5 py-3.5">Worker</th>
                      <th className="px-5 py-3.5">Clinic</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EAF0]">
                    {staff.map((m) => (
                      <tr key={m.id} className="hover:bg-[#F5F7FA]/60">
                        <td className="px-5 py-3.5">
                          <p className="font-semibold text-[#172033]">{m.fullName}</p>
                          <p className="text-xs text-[#687386]">
                            {m.title || 'No title'} • {m.user.phone}
                          </p>
                        </td>
                        <td className="px-5 py-3.5 text-[#172033]">
                          {m.facility.name}
                          <span className="block text-xs text-[#687386]">{m.facility.county}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                              m.isActive
                                ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#047857]'
                                : 'border-[#E5EAF0] bg-[#F5F7FA] text-[#687386]'
                            }`}
                          >
                            {m.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex flex-wrap justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setHoursStaff(m)}
                              className="inline-flex items-center gap-1 rounded-xl border border-[#1677E8]/30 bg-[#EAF3FF] px-2.5 py-1.5 text-xs font-semibold text-[#1677E8] hover:bg-[#1677E8] hover:text-white transition-colors"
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
                              className="inline-flex items-center gap-1 rounded-xl border border-[#E5EAF0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#172033] hover:bg-[#F5F7FA]"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                              Title
                            </button>
                            <button
                              type="button"
                              disabled={updatingId === m.id}
                              onClick={() => setConfirmToggleMember(m)}
                              className="rounded-xl border border-[#E5EAF0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#172033] hover:bg-[#F5F7FA] disabled:opacity-50"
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
                className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-3">
                  <h2 id="worker-hours-heading" className="text-base font-semibold text-[#172033]">
                    Consultation Hours — {hoursStaff.fullName}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setHoursStaff(null)}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E5EAF0] bg-white px-3 py-1.5 text-xs font-medium text-[#687386] hover:text-[#172033]"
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

      <ConfirmDialog
        open={Boolean(confirmToggleMember)}
        onClose={() => setConfirmToggleMember(null)}
        onConfirm={handleConfirmToggle}
        title={confirmToggleMember?.isActive ? 'Deactivate worker' : 'Activate worker'}
        message={
          confirmToggleMember?.isActive
            ? `Deactivating ${confirmToggleMember.fullName} will prevent them from signing in and hide them from patient booking.`
            : `Reactivating ${confirmToggleMember?.fullName} will restore their access and booking availability.`
        }
        confirmLabel={confirmToggleMember?.isActive ? 'Deactivate' : 'Activate'}
        destructive={Boolean(confirmToggleMember?.isActive)}
        loading={Boolean(updatingId)}
      />
    </AdminShell>
  );
}
