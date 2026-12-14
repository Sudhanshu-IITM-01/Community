import { Link } from 'react-router-dom';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import {
  PrismHeroScrollShowcase,
  type PrismProject,
  type PrismService,
} from '@/components/ui/prism-hero-scroll-showcase';
import { Footer } from '@/components/Footer';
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

const LANDING_NAV = [
  { label: 'Groups', href: '/groups' },
  { label: 'Documents', href: '/documents' },
  { label: 'Internships', href: '/internships' },
  { label: 'Hackathons', href: '/hackathons' },
  { label: 'Mocks', href: '/mocks' },
];

export function ShowcasePage() {
  const { themeMode, toggleThemeMode } = useApp();

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <TopAnnouncementBar />

      {/* Floating quick action pill */}
      <div className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/90 px-3.5 py-2 shadow-2xl backdrop-blur-md">
        <Link
          to="/hub"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline"
        >
          Open Community Hub
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <span className="opacity-25">|</span>
        <button
          type="button"
          onClick={toggleThemeMode}
          aria-label="Toggle Light or Dark mode"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] cursor-pointer"
        >
          {themeMode === 'dark' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          {themeMode === 'dark' ? 'Dark' : 'Light'}
        </button>
      </div>

      <PrismHeroScrollShowcase
        brand="IITM BS · UNOFFICIAL HUB"
        nav={LANDING_NAV}
        cta="Enter Hub →"
        ctaHref="/hub"
        heroWord="COMMUNITY"
        portalWord="TOGETHER"
        projects={BS_PROJECTS}
        statement={[
          'Your BS community,',
          'peer learning & prep,',
          'all in one place.',
        ]}
        statementNote="Unofficial student-run portal · Not affiliated with or endorsed by IIT Madras. Scroll to explore student achievements, study groups, and mock sprints — or click Enter Hub."
        services={BS_SERVICES}
        accent="#F5A623"
        distortion={0.85}
        grain={0.4}
        spinSpeed={0.4}
        scrollLength={600}
        moreLabel="Enter Full Hub"
        moreHref="/hub"
        fontFamily='"Plus Jakarta Sans", "Inter", system-ui, sans-serif'
        monoFamily='ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
      />

      <Footer className="mt-0" />
    </div>
  );
}
