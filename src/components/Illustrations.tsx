import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Code2, Sparkles, Trophy, Users } from 'lucide-react';

/**
 * Sleek modern Bento visual replacing the basic flat cartoon illustration.
 */
export function CampusCollaborationIllustration() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-[#1f1a15] via-[#151210] to-[#0d0c0b] p-5 text-[#f7f4ef] shadow-2xl"
      role="region"
      aria-label="Live community hub preview showing active study groups, notes, and hackathons"
    >
      {/* Warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-amber-500/20 blur-3xl"
      />

      {/* Top mini status bar */}
      <div className="relative flex items-center justify-between border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs font-bold tracking-tight">Community Pulse</span>
        </div>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
          2,740+ BS Peers
        </span>
      </div>

      {/* Stacked sleek micro-cards */}
      <div className="relative mt-4 space-y-2.5">
        <Link
          to="/groups"
          className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 transition hover:border-amber-400/40 hover:bg-white/[0.08]"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-300">
              <Users className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">Foundation &amp; Diploma Study</p>
              <p className="text-[11px] text-stone-400">Maths, Stats, Python, MAD I/II</p>
            </div>
          </div>
          <ArrowUpRight className="h-3.5 w-3.5 text-stone-400" />
        </Link>

        <Link
          to="/documents"
          className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 transition hover:border-sky-400/40 hover:bg-white/[0.08]"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-300">
              <BookOpen className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">Revision Vault · PDFs</p>
              <p className="text-[11px] text-stone-400">DP Cheat Sheet · Stats II Past Papers</p>
            </div>
          </div>
          <span className="rounded-md bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
            Search
          </span>
        </Link>

        <div className="grid grid-cols-2 gap-2.5">
          <Link
            to="/dsa-mocks"
            className="rounded-xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-rose-400/40 hover:bg-white/[0.08]"
          >
            <div className="flex items-center justify-between text-rose-300">
              <Code2 className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Live</span>
            </div>
            <p className="mt-2 text-xs font-bold text-white">DSA Mock #8</p>
            <p className="text-[11px] text-stone-400">Trees &amp; Graphs</p>
          </Link>

          <Link
            to="/hackathons"
            className="rounded-xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-emerald-400/40 hover:bg-white/[0.08]"
          >
            <div className="flex items-center justify-between text-emerald-300">
              <Trophy className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Open</span>
            </div>
            <p className="mt-2 text-xs font-bold text-white">NeuralSpark</p>
            <p className="text-[11px] text-stone-400">Squad Seats Open</p>
          </Link>
        </div>
      </div>

      {/* Footer mini bar */}
      <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-stone-400">
        <span>Peer Study · Hackathons · Research</span>
        <Link
          to="/showcase"
          className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-amber-200"
        >
          <Sparkles className="h-3 w-3" />
          3D Tour
        </Link>
      </div>
    </div>
  );
}

const ACHIEVEMENT_PHOTOS: Record<'dsa' | 'research' | 'hackathon', string> = {
  dsa: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
  research:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
  hackathon:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
};

export function AchievementVisual({ type }: { type: 'dsa' | 'research' | 'hackathon' }) {
  const label =
    type === 'dsa'
      ? '4/4 AC · 100% Score'
      : type === 'research'
        ? 'National Symposium'
        : 'SIH 2026 · 1st Place';

  return (
    <div className="relative h-44 w-full overflow-hidden bg-[#191614]">
      <img
        src={ACHIEVEMENT_PHOTOS[type]}
        alt={label}
        loading="lazy"
        className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0b] via-[#0d0c0b]/35 to-transparent" />
      <span className="absolute bottom-3 left-4 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 backdrop-blur-md">
        {label}
      </span>
    </div>
  );
}
