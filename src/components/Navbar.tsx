import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  Code2,
  FileText,
  Gamepad2,
  GraduationCap,
  Home,
  LogIn,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Palette,
  ScrollText,
  Shield,
  Sparkles,
  Sun,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import { COMMUNITY_CONFIG } from '../config/community';
import { useApp } from '../context/AppContext';
import { AdminConsoleModal } from './AdminConsoleModal';
import { Button } from './Button';
import { Modal } from './Modal';

export interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  group: 'Community' | 'Academics & Prep' | 'Opportunities & Chill';
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/hub', icon: Home, group: 'Community' },
  { label: 'Our Groups', to: '/groups', icon: Users, group: 'Community' },
  { label: 'Documents', to: '/documents', icon: FileText, group: 'Academics & Prep' },
  { label: 'Events', to: '/events', icon: Calendar, group: 'Community' },
  { label: 'Hackathons', to: '/hackathons', icon: Trophy, group: 'Opportunities & Chill' },
  { label: 'Internships', to: '/internships', icon: Briefcase, group: 'Opportunities & Chill' },
  { label: 'Mocks', to: '/mocks', icon: GraduationCap, group: 'Academics & Prep' },
  { label: 'DSA Mocks', to: '/dsa-mocks', icon: Code2, group: 'Academics & Prep' },
  { label: 'Q&A', to: '/qna', icon: MessageSquare, group: 'Community' },
  { label: 'Games', to: '/games', icon: Gamepad2, group: 'Opportunities & Chill' },
  { label: 'Achievements', to: '/achievements', icon: Award, group: 'Community' },
  { label: 'Our Abstract', to: '/abstract', icon: ScrollText, group: 'Academics & Prep' },
  { label: 'Profile', to: '/profile', icon: User, group: 'Opportunities & Chill' },
];

const NAV_GROUPS: NavItem['group'][] = [
  'Community',
  'Academics & Prep',
  'Opportunities & Chill',
];

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-5">
        {/* Brand mark */}
        <NavLink
          to="/hub"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-[var(--bg-muted)]/60"
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#fdb940] to-[#e5940c] text-base shadow-sm shadow-amber-500/20"
            aria-hidden="true"
          >
            🌞
          </span>
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
              {COMMUNITY_CONFIG.brandName}
            </span>
            <span className="block truncate text-[11px] font-medium text-[var(--text-muted)]">
              {COMMUNITY_CONFIG.brandSubtitle}
            </span>
          </div>
        </NavLink>

        {/* Grouped Navigation */}
        <nav aria-label="Primary navigation" className="space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group}>
              <p className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {group}
              </p>
              <div className="space-y-0.5">
                {NAV_ITEMS.filter((i) => i.group === group).map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium transition-all ${
                          isActive
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold ring-1 ring-inset ring-[var(--accent)]/25'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]/70 hover:text-[var(--text-primary)]'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Subtle 3D Landing Promo Link */}
      <NavLink
        to="/"
        onClick={onNavigate}
        className="mt-6 flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)]/40 hover:bg-[var(--bg-card-hover)]"
      >
        <span className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
          3D Landing Page
        </span>
        <span className="text-[11px] text-[var(--text-muted)]">↗</span>
      </NavLink>
    </div>
  );
}

export function Navbar() {
  const {
    themeMode,
    toggleThemeMode,
    colorScheme,
    setColorScheme,
    profile,
    signIn,
    signOut,
    pendingFeedQueue,
  } = useApp();

  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [schemeMenuOpen, setSchemeMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const [loginName, setLoginName] = useState(profile.name);
  const [loginEmail, setLoginEmail] = useState(profile.email);

  const activeScheme =
    COMMUNITY_CONFIG.themeSchemes.find((s) => s.id === colorScheme) ||
    COMMUNITY_CONFIG.themeSchemes[0];

  const currentTab = NAV_ITEMS.find((i) => i.to === location.pathname);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(loginName, loginEmail);
    setSignInOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-primary)]/85 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile Logo or Desktop Current Route Breadcrumb */}
          <div className="flex min-w-0 items-center gap-3">
            <NavLink
              to="/hub"
              className="flex items-center gap-2 md:hidden"
              onClick={() => setMobileOpen(false)}
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#fdb940] to-[#e5940c] text-base"
                aria-hidden="true"
              >
                🌞
              </span>
              <span className="text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
                {COMMUNITY_CONFIG.brandName}
              </span>
            </NavLink>

            <div className="hidden md:flex items-center gap-2 text-xs">
              <span className="font-medium text-[var(--text-muted)]">Hub</span>
              <span className="text-[var(--text-muted)]">/</span>
              <span className="font-semibold text-[var(--text-primary)]">
                {currentTab?.label || 'Overview'}
              </span>
              <span className="ml-2 hidden lg:inline-flex items-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                Unofficial Student Portal
              </span>
            </div>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Light / Dark mode toggle */}
            <button
              type="button"
              onClick={toggleThemeMode}
              aria-label={`Switch to ${themeMode === 'dark' ? 'Light' : 'Dark'} mode`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)] cursor-pointer"
            >
              {themeMode === 'dark' ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              )}
            </button>

            {/* Extensible Color-Scheme Pill Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSchemeMenuOpen((prev) => !prev)}
                aria-expanded={schemeMenuOpen}
                aria-label="Color scheme selector"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)] cursor-pointer"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: activeScheme.swatch }}
                />
                <span className="hidden sm:inline">{activeScheme.label}</span>
                <ChevronDown className="h-3 w-3 text-[var(--text-muted)]" />
              </button>

              {schemeMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-2 shadow-2xl z-50"
                  onMouseLeave={() => setSchemeMenuOpen(false)}
                >
                  <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                    <Palette className="h-3.5 w-3.5" />
                    Theme Palette
                  </div>
                  {COMMUNITY_CONFIG.themeSchemes.map((scheme) => (
                    <button
                      key={scheme.id}
                      type="button"
                      onClick={() => {
                        setColorScheme(scheme.id);
                        setSchemeMenuOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: scheme.swatch }}
                        />
                        {scheme.label}
                      </span>
                      {colorScheme === scheme.id && (
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      )}
                    </button>
                  ))}
                  <div className="mt-1 border-t border-[var(--border-color)] px-2.5 pt-2 pb-1 text-[11px] text-[var(--text-muted)]">
                    Extensible palette system · More themes in v2
                  </div>
                </div>
              )}
            </div>

            {/* Sign In button */}
            {profile.isSignedIn ? (
              <button
                type="button"
                onClick={signOut}
                className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--accent)]/25 transition cursor-pointer"
                title="Click to sign out"
              >
                <span>{profile.name.split(' ')[0]}</span>
                <LogOut className="h-3.5 w-3.5" />
              </button>
            ) : (
              <Button
                size="sm"
                variant="primary"
                className="hidden md:inline-flex"
                onClick={() => setSignInOpen(true)}
              >
                <LogIn className="h-3.5 w-3.5" />
                Sign In
              </Button>
            )}

            {/* Admin button */}
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className={`hidden md:inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                profile.isAdminMode
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-text)]'
                  : 'border-[var(--accent)]/50 bg-transparent text-[var(--accent)] hover:bg-[var(--accent-soft)]'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              Admin
              {pendingFeedQueue.length > 0 && (
                <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-extrabold text-white">
                  {pendingFeedQueue.length}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-1.5 text-[var(--text-primary)] md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (<768px) */}
        {mobileOpen && (
          <div className="max-h-[80vh] overflow-y-auto border-t border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-4 md:hidden custom-scroll">
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                        isActive
                          ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                          : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-color)]'
                      }`
                    }
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-color)] pt-3">
              {profile.isSignedIn ? (
                <Button size="sm" variant="outline" className="flex-1" onClick={signOut}>
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out ({profile.name.split(' ')[0]})
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="primary"
                  className="flex-1"
                  onClick={() => {
                    setMobileOpen(false);
                    setSignInOpen(true);
                  }}
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Sign In
                </Button>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setAdminOpen(true);
                }}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--accent)]/60 px-3 py-1.5 text-xs font-bold text-[var(--accent)] cursor-pointer"
              >
                <Shield className="h-3.5 w-3.5" />
                Admin
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mock Sign In Modal */}
      <Modal
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        title="Sign In to Community Hub"
        subtitle="Prototype local session — no institutional credentials required"
      >
        <form onSubmit={handleSignInSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
              Display Name
            </label>
            <input
              type="text"
              value={loginName}
              onChange={(e) => setLoginName(e.target.value)}
              required
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
              Community Email
            </label>
            <input
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <p className="rounded-xl bg-[var(--bg-muted)] p-3 text-xs text-[var(--text-muted)]">
            Note: This is an unofficial student-run prototype. Do not enter official institute
            passwords.
          </p>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setSignInOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Continue as Member
            </Button>
          </div>
        </form>
      </Modal>

      {/* Admin-Only Publisher & Moderator Console Modal */}
      <AdminConsoleModal open={adminOpen} onClose={() => setAdminOpen(false)} />
    </>
  );
}
