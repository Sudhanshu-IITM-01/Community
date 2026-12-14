import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  Gamepad2,
  GraduationCap,
  MessageSquare,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { CampusCollaborationIllustration } from '../components/Illustrations';
import { ScrambleText } from '../components/ScrambleText';

const QUICK_TILES = [
  {
    to: '/internships',
    label: 'Internships',
    hint: 'Admin-verified openings',
    icon: Briefcase,
  },
  {
    to: '/mocks',
    label: 'Course Mocks',
    hint: 'Timed quiz practice',
    icon: GraduationCap,
  },
  {
    to: '/qna',
    label: 'Q&A Board',
    hint: 'Peer doubt solving',
    icon: MessageSquare,
  },
  {
    to: '/games',
    label: 'Chill Lobby',
    hint: '34 students online',
    icon: Gamepad2,
  },
];

export function HomePage() {
  const { events, reminderEventIds, toggleEventReminder } = useApp();
  const upcomingEvent = events[0];
  const isReminderSet = upcomingEvent ? reminderEventIds.includes(upcomingEvent.id) : false;

  return (
    <div className="space-y-8">
      {/* Editorial Hero + Live Interactive 3D Prism */}
      <section className="bg-blueprint-glow grid items-center gap-6 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-[var(--shadow-card)] md:grid-cols-12">
        <div className="space-y-4 md:col-span-6">
          <Badge variant="warning">
            <ScrambleText text="Independent Student Initiative" />
          </Badge>

          <h1 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[var(--text-primary)] lg:text-4xl xl:text-[44px]">
            Your BS community, in one place.
          </h1>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)] lg:text-base">
            A warm, student-run hub supporting peer learning, course discussions, research,
            seminars, hackathons, and collaboration among BS students and working professionals.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link to="/groups">
              <Button variant="primary" size="md">
                Explore Our Groups →
              </Button>
            </Link>
            <Link to="/documents">
              <Button variant="outline" size="md">
                <BookOpen className="h-4 w-4" />
                Browse Documents
              </Button>
            </Link>
          </div>

          <p className="text-[11px] font-medium text-[var(--text-muted)]">
            Unofficial peer-led portal · Not affiliated with or endorsed by IIT Madras.
          </p>
        </div>

        <div className="md:col-span-6">
          <CampusCollaborationIllustration />
        </div>
      </section>

      {/* Quick Access Strip */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {QUICK_TILES.map((tile) => {
          const Icon = tile.icon;
          return (
            <Link
              key={tile.to}
              to={tile.to}
              className="group flex items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:bg-[var(--bg-card-hover)]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[var(--text-primary)]">
                  {tile.label}
                </p>
                <p className="truncate text-[11px] text-[var(--text-muted)]">{tile.hint}</p>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Bottom 2-column Bento: Welcome Guide & Rules + Upcoming Event */}
      <section className="grid gap-6 lg:grid-cols-2">
        <Card
          badge="Beginner Friendly"
          badgeVariant="success"
          title="Welcome Guide & Rules"
          actions={
            <Link to="/groups">
              <Button variant="subtle" size="sm">
                <Users className="h-3.5 w-3.5" />
                Go to Our Groups
              </Button>
            </Link>
          }
        >
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                1
              </span>
              <span>Join your batch and subject WhatsApp groups in Our Groups.</span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                2
              </span>
              <span>Use Documents and Q&amp;A to revise with peers before quizzes.</span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                3
              </span>
              <span>
                Keep discussions respectful, credit note authors, and avoid sharing exam leaks or
                spam.
              </span>
            </li>
          </ol>
        </Card>

        {upcomingEvent && (
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
            <div>
              <div className="mb-4 flex items-center justify-between gap-3">
                <Badge variant="info">Upcoming Event</Badge>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {upcomingEvent.dateTime}
                </span>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#141210] p-5 text-[#f7f4ef]">
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80"
                  alt="Students coding together"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-25"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#141210] via-[#141210]/85 to-transparent" />
                <div className="relative z-10">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-400">
                    Featured Community Session
                  </p>
                  <h3 className="mt-1.5 text-xl font-extrabold tracking-tight">
                    {upcomingEvent.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-300">
                    {upcomingEvent.homeBlurb || upcomingEvent.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-color)] pt-4">
              <Button
                variant={isReminderSet ? 'subtle' : 'primary'}
                size="sm"
                onClick={() => toggleEventReminder(upcomingEvent.id)}
              >
                {isReminderSet ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Reminder Set
                  </>
                ) : (
                  <>
                    <Bell className="h-3.5 w-3.5" />
                    Set Reminder
                  </>
                )}
              </Button>
              <Link to="/events">
                <Button variant="outline" size="sm">
                  All Events
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
