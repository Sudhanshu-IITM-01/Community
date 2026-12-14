import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Footer } from './Footer';
import { Navbar, SidebarNav } from './Navbar';
import { TopAnnouncementBar } from './TopAnnouncementBar';

export function Layout({ children }: { children: React.ReactNode }) {
  const { toastMessage } = useApp();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <TopAnnouncementBar />

      <div className="flex flex-1">
        {/* Sleek Desktop Sidebar */}
        <aside className="hidden md:block w-60 shrink-0 border-r border-[var(--border-color)] bg-[var(--bg-secondary)]/70">
          <div className="sticky top-0 h-screen overflow-y-auto custom-scroll">
            <SidebarNav />
          </div>
        </aside>

        {/* Main Content Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
            {children}
          </main>
          <Footer />
        </div>
      </div>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-[var(--accent)]/40 bg-[var(--bg-card)] px-4 py-3 text-xs sm:text-sm font-semibold text-[var(--text-primary)] shadow-2xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
