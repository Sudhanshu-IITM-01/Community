import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  Code2,
  FileText,
  Gamepad2,
  GraduationCap,
  MessageSquare,
  ScrollText,
  Trophy,
  User,
  Users,
} from 'lucide-react';
import {
  PrismHeroScrollShowcase,
  type PrismProject,
  type PrismService,
} from '@/components/ui/prism-hero-scroll-showcase';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { TopAnnouncementBar } from '@/components/TopAnnouncementBar';
import { useApp } from '@/context/AppContext';

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

const BS_PROJECTS: PrismProject[] = [
  {
    title: 'SIH 2026 Winner',
    subtitle: 'Offline-first agritech PWA built by a cross-batch BS squad',
    date: '2026.06.18',
    highlight: '1st Place National',
    tags: ['hackathons', 'pwa', 'our-groups'],
    image: img('photo-1522071820081-009f0129c71c'),
    color: '#D97706',
  },
  {
    title: 'DSA Mock #7',
    subtitle: 'Weekly timed graph & DP sprints with peer editorials',
    date: '2026.08.10',
    highlight: '100% Top Score',
    tags: ['dsa', 'python', 'c++'],
    image: img('photo-1515879218367-8466d910aaa4'),
    color: '#F5A623',
  },
  {
    title: 'Tamil ASR Paper',
    subtitle: 'Low-resource speech fine-tuning presented at National Symposium',
    date: '2026.07.22',
    highlight: 'Peer Reviewed',
    tags: ['research', 'mlt', 'ieee-abstract'],
    image: img('photo-1551288049-bebda4e38f71'),
    color: '#C4763A',
  },
  {
    title: 'Micro-Grid ML',
    subtitle: 'Sustainable hostel load forecasting from Our Abstract',
    date: '2026.08.04',
    highlight: 'Open Source',
    tags: ['data-science', 'sustainability', 'diploma-ds'],
    image: img('photo-1451187580459-43490279c0fa'),
    color: '#B45309',
  },
];

const BS_SERVICES: PrismService[] = [
  {
    title: 'Peer Study Circles',
    body: 'Subject-wise WhatsApp squads, searchable revision PDFs, and weekly Q&A threads across Foundation, Diploma, and Degree.',
    note: 'Independent student initiative · Not affiliated with or endorsed by IIT Madras.',
    badge: 'Community Core',
    image: img('photo-1523240795612-9a054b0db644'),
    color: '#F5A623',
  },
  {
    title: 'Mocks & Research Lab',
    body: 'Timed course quizzes, DSA coding rounds, IEEE abstract peer reviews, and chill study-break lobbies.',
    note: 'Built by BS students for BS learners and working professionals.',
    badge: 'Open To All',
    image: img('photo-1504384308090-c894fdcc538d'),
    color: '#C4763A',
  },
];

const HERO_NAV = [
  { label: 'Our Groups', href: '/groups' },
  { label: 'Documents', href: '/documents' },
  { label: 'Internships', href: '/internships' },
  { label: 'Hackathons', href: '/hackathons' },
  { label: 'Mocks', href: '/mocks' },
  { label: 'Q&A', href: '/qna' },
];

const HUB_SECTIONS = [
  { to: '/groups', label: 'Our Groups', hint: 'WhatsApp study squads & QR', icon: Users },
  { to: '/documents', label: 'Documents', hint: 'Notes, past papers & PDFs', icon: FileText },
  { to: '/events', label: 'Events', hint: 'Seminars & study sprints', icon: Calendar },
  { to: '/hackathons', label: 'Hackathons', hint: 'Open squads & problem tracks', icon: Trophy },
  { to: '/internships', label: 'Internships', hint: 'Admin-verified roles', icon: Briefcase },
  { to: '/mocks', label: 'Mocks', hint: 'Course practice quizzes', icon: GraduationCap },
  { to: '/dsa-mocks', label: 'DSA Mocks', hint: 'Timed coding rounds', icon: Code2 },
  { to: '/qna', label: 'Q&A Board', hint: 'Peer course doubts', icon: MessageSquare },
  { to: '/games', label: 'Games Lobby', hint: '34 students online', icon: Gamepad2 },
  { to: '/achievements', label: 'Achievements', hint: 'Wins & milestones', icon: Award },
  { to: '/abstract', label: 'Our Abstract', hint: 'IEEE paper submissions', icon: ScrollText },
  { to: '/profile', label: 'Profile', hint: 'Survey & saved reminders', icon: User },
];

export function HomePage() {
  const { events, reminderEventIds, toggleEventReminder } = useApp();
  const upcomingEvent = events[0];
  const isReminderSet = upcomingEvent ? reminderEventIds.includes(upcomingEvent.id) : false;

  // Always start at the top 3D prism animation whenever the page loads or refreshes
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <TopAnnouncementBar />

      {/* Full-screen 3D Prism Opening Experience */}
      <PrismHeroScrollShowcase
        brand="IITM BS · UNOFFICIAL HUB"
        nav={HERO_NAV}
        cta="Explore Hub ↓"
        ctaHref="#community-hub"
        heroWord="COMMUNITY"
        portalWord="TOGETHER"
        projects={BS_PROJECTS}
        statement={[
          'Your BS community,',
          'peer learning & prep,',
          'all in one place.',
        ]}
        statementNote="Unofficial student-run portal · Not affiliated with or endorsed by IIT Madras. Scroll down into the full hub or jump directly to any section below."
        services={BS_SERVICES}
        accent="#F5A623"
        distortion={0.85}
        grain={0.4}
        spinSpeed={0.4}
        scrollLength={440}
        moreLabel="Browse All Groups"
        moreHref="/groups"
        fontFamily='"Plus Jakarta Sans", "Inter", system-ui, sans-serif'
        monoFamily='ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
      />

      {/* Community Hub Section directly below the 3D scroll story */}
      <div id="community-hub" className="border-t border-[var(--border-color)]">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
          {/* Hub Overview Header */}
          <section className="bg-blueprint-glow rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-10 shadow-[var(--shadow-card)]">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-4">
                <Badge variant="warning">Independent Student Initiative</Badge>
                <h1 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  Your BS community, in one place.
                </h1>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  A warm, student-run hub supporting peer learning, course discussions, research,
                  seminars, hackathons, and collaboration among BS students and working
                  professionals.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link to="/groups">
                    <Button variant="primary" size="lg">
                      Explore Our Groups →
                    </Button>
                  </Link>
                  <Link to="/documents">
                    <Button variant="outline" size="lg">
                      <BookOpen className="h-4 w-4" />
                      Browse Documents
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:w-80 shrink-0">
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
                  <p className="text-2xl font-extrabold text-[var(--accent)]">2,740+</p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">BS Peers Connected</p>
                </div>
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
                  <p className="text-2xl font-extrabold text-[var(--accent)]">13</p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">Community Modules</p>
                </div>
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
                  <p className="text-2xl font-extrabold text-[var(--accent)]">34</p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">Online in Lobby</p>
                </div>
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
                  <p className="text-2xl font-extrabold text-[var(--accent)]">100%</p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">Student-Led</p>
                </div>
              </div>
            </div>
          </section>

          {/* All Hub Sections Grid */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                Explore All Sections
              </h2>
              <span className="text-xs text-[var(--text-muted)]">
                Jump directly into any community tool
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {HUB_SECTIONS.map((sec) => {
                const Icon = sec.icon;
                return (
                  <Link
                    key={sec.to}
                    to={sec.to}
                    className="group flex items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:bg-[var(--bg-card-hover)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[var(--text-primary)]">
                        {sec.label}
                      </p>
                      <p className="truncate text-[11px] text-[var(--text-muted)]">{sec.hint}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Welcome Guide & Upcoming Event */}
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
        </main>

        <Footer className="mt-8" />
      </div>
    </div>
  );
}
