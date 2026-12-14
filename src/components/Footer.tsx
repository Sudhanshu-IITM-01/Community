import { Link } from 'react-router-dom';
import { COMMUNITY_CONFIG } from '../config/community';

export function Footer({ className = 'mt-16' }: { className?: string }) {
  return (
    <footer className={`${className} border-t border-[var(--border-color)] bg-[var(--bg-secondary)]`}>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:text-left">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-base shadow-sm"
            aria-hidden="true"
          >
            ☀️
          </span>
          <div>
            <p className="text-sm font-bold text-[var(--text-primary)]">
              {COMMUNITY_CONFIG.fullTitle}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {COMMUNITY_CONFIG.disclaimerFooter}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[var(--text-muted)]">
          <Link to="/groups" className="hover:text-[var(--accent)] transition-colors">
            Our Groups
          </Link>
          <Link to="/documents" className="hover:text-[var(--accent)] transition-colors">
            Documents
          </Link>
          <Link to="/qna" className="hover:text-[var(--accent)] transition-colors">
            Q&A Board
          </Link>
          <Link to="/abstract" className="hover:text-[var(--accent)] transition-colors">
            Our Abstract
          </Link>
          <Link to="/profile" className="hover:text-[var(--accent)] transition-colors">
            Profile
          </Link>
        </div>
      </div>
    </footer>
  );
}
