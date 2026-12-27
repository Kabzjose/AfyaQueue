'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Clock,
  LogOut,
  Maximize2,
  Menu,
  Minimize2,
  Radio,
  UserCircle2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { roleHomePath, useAuth } from '@/lib/auth';
import { NAIROBI_TZ } from '@/lib/datetime';

export interface NavItem {
  href: string;
  label: string;
  icon?: LucideIcon;
  section?: 'MAIN MENU' | 'SYSTEM';
}

function NairobiClock() {
  const [now, setNow] = useState<string>('');

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-KE', {
        timeZone: NAIROBI_TZ,
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());

    const initId = setTimeout(() => setNow(format()), 0);
    const id = setInterval(() => setNow(format()), 30_000);
    return () => {
      clearTimeout(initId);
      clearInterval(id);
    };
  }, []);

  if (!now) return null;

  return (
    <div className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-[#F5F7FA] px-3 py-1.5 text-xs font-medium text-[#172033]">
      <Clock className="h-3.5 w-3.5 text-[#1677E8]" aria-hidden="true" />
      <span>{now} EAT</span>
    </div>
  );
}

export function AppShell({
  title,
  description,
  navItems,
  userDisplayName,
  liveConnected,
  showFullscreen = false,
  publicTopBar = false,
  children,
}: {
  title: string;
  description?: string;
  navItems: NavItem[];
  userDisplayName?: string;
  liveConnected?: boolean;
  showFullscreen?: boolean;
  publicTopBar?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore browser fullscreen restriction
    }
  }

  // Public top-bar layout for unauthenticated / marketing / directory views
  if (publicTopBar || !user) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] text-[#172033] flex flex-col">
        <header className="sticky top-0 z-30 border-b border-[#E5EAF0] bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <Link
              href={user ? roleHomePath(user.role) : '/'}
              className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677E8] rounded-lg"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1677E8] text-white shadow-xs">
                <Activity className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="block text-base font-bold leading-none tracking-tight text-[#172033]">
                  AfyaQueue
                </span>
                <span className="block text-[11px] font-medium text-[#687386]">
                  Hospital Queue System
                </span>
              </div>
            </Link>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#EAF3FF] text-[#1677E8] font-semibold'
                        : 'text-[#687386] hover:bg-[#F5F7FA] hover:text-[#172033]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5">
              <NairobiClock />
              {user ? (
                <Link
                  href={roleHomePath(user.role)}
                  className="rounded-xl bg-[#1677E8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#125BB5]"
                >
                  Open Dashboard
                </Link>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    href="/login"
                    className="rounded-xl px-3.5 py-2 text-sm font-medium text-[#172033] hover:bg-[#F5F7FA]"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-xl bg-[#1677E8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#125BB5]"
                  >
                    Register
                  </Link>
                </div>
              )}

              <button
                type="button"
                onClick={() => setDrawerOpen((o) => !o)}
                aria-expanded={drawerOpen}
                aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
                className="md:hidden rounded-xl border border-[#E5EAF0] p-2 text-[#172033] hover:bg-[#F5F7FA]"
              >
                {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {drawerOpen && (
            <div className="border-t border-[#E5EAF0] bg-white px-4 py-3 md:hidden">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      pathname === item.href
                        ? 'bg-[#EAF3FF] text-[#1677E8] font-semibold'
                        : 'text-[#687386] hover:bg-[#F5F7FA]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                {!user && (
                  <div className="mt-2 flex flex-col gap-2 border-t border-[#E5EAF0] pt-3">
                    <Link
                      href="/login"
                      onClick={() => setDrawerOpen(false)}
                      className="rounded-xl border border-[#E5EAF0] px-3 py-2 text-center text-sm font-medium text-[#172033]"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setDrawerOpen(false)}
                      className="rounded-xl bg-[#1677E8] px-3 py-2 text-center text-sm font-semibold text-white"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </nav>
            </div>
          )}
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">{children}</main>
      </div>
    );
  }

  const mainMenuItems = navItems.filter((i) => i.section !== 'SYSTEM');
  const systemItems = navItems.filter((i) => i.section === 'SYSTEM');
  const roleLabel =
    user.role === 'STAFF'
      ? 'Clinical Staff'
      : user.role === 'ADMIN'
        ? 'Administrator'
        : 'Patient';

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-[#E5EAF0] px-5 py-4">
          <Link
            href={roleHomePath(user.role)}
            onClick={() => setDrawerOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1677E8] text-white shadow-xs">
              <Activity className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="block text-base font-bold leading-tight tracking-tight text-[#172033]">
                AfyaQueue
              </span>
              <span className="block text-[11px] font-medium text-[#687386]">
                Hospital Management
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden rounded-lg p-1.5 text-[#687386] hover:bg-[#F5F7FA]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav aria-label="Sidebar navigation" className="space-y-6 px-3.5 py-5">
          <div>
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#687386]">
              Main Menu
            </p>
            <ul className="mt-2 space-y-1">
              {mainMenuItems.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors ${
                        active
                          ? 'bg-[#EAF3FF] text-[#1677E8] font-semibold'
                          : 'text-[#687386] hover:bg-[#F5F7FA] hover:text-[#172033]'
                      }`}
                    >
                      {Icon && (
                        <Icon
                          className={`h-4 w-4 shrink-0 ${active ? 'text-[#1677E8]' : 'text-[#687386]'}`}
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {systemItems.length > 0 && (
            <div>
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#687386]">
                System
              </p>
              <ul className="mt-2 space-y-1">
                {systemItems.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors ${
                          active
                            ? 'bg-[#EAF3FF] text-[#1677E8] font-semibold'
                            : 'text-[#687386] hover:bg-[#F5F7FA] hover:text-[#172033]'
                        }`}
                      >
                        {Icon && (
                          <Icon
                            className={`h-4 w-4 shrink-0 ${active ? 'text-[#1677E8]' : 'text-[#687386]'}`}
                            aria-hidden="true"
                          />
                        )}
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </nav>
      </div>

      {/* Bottom User Card */}
      <div className="border-t border-[#E5EAF0] p-4">
        <div className="flex items-center gap-3 rounded-xl bg-[#F5F7FA] p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF3FF] text-[#1677E8]">
            <UserCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-[#172033]">
              {userDisplayName || roleLabel}
            </p>
            <p className="truncate text-[11px] text-[#687386]">{roleLabel}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-xs font-semibold text-[#687386] hover:bg-[#F5F7FA] hover:text-[#172033] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677E8]"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#172033]">
      {/* Fixed Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-[#E5EAF0] bg-white lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile / Tablet Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#172033]/40 lg:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="fixed inset-y-0 left-0 w-64 border-r border-[#E5EAF0] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-[#E5EAF0] bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden rounded-xl border border-[#E5EAF0] p-2 text-[#172033] hover:bg-[#F5F7FA]"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate text-xl font-semibold tracking-tight text-[#172033] sm:text-2xl">
                  {title}
                </h1>
                {description && (
                  <p className="truncate text-xs text-[#687386] sm:text-[13px]">{description}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {liveConnected !== undefined && (
                <span
                  role="status"
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    liveConnected
                      ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#047857]'
                      : 'border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#B45309]'
                  }`}
                >
                  <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {liveConnected ? 'Live Sync' : 'Reconnecting'}
                  </span>
                </span>
              )}

              <NairobiClock />

              {showFullscreen && (
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen monitor'}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  className="hidden sm:inline-flex items-center justify-center rounded-xl border border-[#E5EAF0] bg-white p-2 text-[#687386] hover:bg-[#F5F7FA] hover:text-[#172033]"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
