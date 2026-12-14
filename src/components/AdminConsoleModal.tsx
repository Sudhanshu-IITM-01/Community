import React, { useState } from 'react';
import {
  Check,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BadgeVariant } from '../types';
import { parseRawHackathonText, parseRawInternshipText } from '../utils/smartParser';
import { Badge } from './Badge';
import { Button } from './Button';
import { Modal } from './Modal';

type AdminTab = 'feed' | 'paste' | 'manage';

const SAMPLE_INTERNSHIP_PASTE =
  'ML Research Intern — Vision Lab\nRemote · 4 months · Stipend ₹25k/mo\nWork on document OCR & lightweight vision transformers.\nOpen to Diploma DS & Degree students.\nhttps://example.com/vision-lab-role';

const SAMPLE_HACKATHON_PASTE =
  'Team CampusMind · 2 Seats Left\nAI quiz & formula explainer built around IITM BS Stats/MLT notes.\nLeader: sneha.bs@student-hub.example';

export function AdminConsoleModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const {
    profile,
    toggleAdminMode,
    pendingFeedQueue,
    syncDailyFeed,
    approveFeedItem,
    dismissFeedItem,
    internships,
    addInternship,
    removeInternship,
    teams,
    addHackathonTeam,
    removeHackathonTeam,
    abstracts,
    approveAbstract,
    questions,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<AdminTab>('feed');
  const [publishKind, setPublishKind] = useState<'internship' | 'hackathon'>('internship');
  const [rawPaste, setRawPaste] = useState('');

  // Internship draft fields
  const [intTitle, setIntTitle] = useState('');
  const [intCategory, setIntCategory] = useState('Data Science');
  const [intMeta, setIntMeta] = useState('Remote · 3 months · Stipend ₹18k/mo');
  const [intDesc, setIntDesc] = useState('');
  const [intDetailsText, setIntDetailsText] = useState('');
  const [intApplyUrl, setIntApplyUrl] = useState('');

  // Hackathon draft fields
  const [hackName, setHackName] = useState('');
  const [hackSeats, setHackSeats] = useState(2);
  const [hackProblem, setHackProblem] = useState('');
  const [hackLeader, setHackLeader] = useState('');

  const handleSmartParse = (sample?: string) => {
    const source = sample ?? rawPaste;
    if (sample) setRawPaste(sample);
    if (!source.trim()) {
      showToast('Paste a raw LinkedIn, WhatsApp, or Devfolio message first.');
      return;
    }

    if (publishKind === 'internship') {
      const parsed = parseRawInternshipText(source);
      setIntTitle(parsed.title);
      setIntCategory(parsed.category);
      setIntMeta(parsed.meta);
      setIntDesc(parsed.description);
      setIntDetailsText(parsed.details.join('\n'));
      setIntApplyUrl(parsed.applyUrl);
      showToast('Auto-filled Internship fields from pasted text!');
    } else {
      const parsed = parseRawHackathonText(source);
      setHackName(parsed.name);
      setHackSeats(parsed.seatsLeft);
      setHackProblem(parsed.problem);
      setHackLeader(parsed.leaderEmail);
      showToast('Auto-filled Hackathon squad fields from pasted text!');
    }
  };

  const handlePublishInternship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!intTitle.trim()) return;
    const variant: BadgeVariant =
      intCategory === 'Data Science'
        ? 'info'
        : intCategory === 'Analytics'
          ? 'warning'
          : 'success';
    const details = intDetailsText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    addInternship({
      title: intTitle.trim(),
      category: intCategory,
      categoryVariant: variant,
      meta: intMeta.trim() || 'Remote · 3 months',
      description: intDesc.trim() || 'Admin-verified opening for BS students.',
      ctaLabel: intApplyUrl.trim() ? 'View Role PDF' : 'Read Details',
      details: details.length > 0 ? details : ['Admin-verified community listing.'],
      applyUrl: intApplyUrl.trim() || undefined,
    });

    setRawPaste('');
    setIntTitle('');
    setIntDesc('');
    setIntDetailsText('');
    setIntApplyUrl('');
  };

  const handlePublishHackathon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hackName.trim() || !hackProblem.trim()) return;
    addHackathonTeam({
      name: hackName.trim(),
      seatsLeft: Math.max(1, Number(hackSeats) || 2),
      problem: hackProblem.trim(),
      leaderEmail: hackLeader.trim() || 'coordinator.bs@student-hub.example',
    });

    setRawPaste('');
    setHackName('');
    setHackSeats(2);
    setHackProblem('');
    setHackLeader('');
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="xl"
      title="Admin-Only Publisher & Moderator Console"
      subtitle="Only Admin can publish Internships & Hackathons — students have read-only access"
    >
      <div className="space-y-5">
        {/* Top Summary + Admin Mode Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3.5">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[var(--accent)]" />
            <div>
              <p className="text-xs font-bold text-[var(--text-primary)]">
                Admin Access Active · {internships.length} Internships · {teams.length} Teams ·{' '}
                {questions.length} Q&amp;A
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">
                Student submission forms for Internships &amp; Hackathons are disabled.
              </p>
            </div>
          </div>
          <Button
            size="sm"
            variant={profile.isAdminMode ? 'primary' : 'outline'}
            onClick={toggleAdminMode}
          >
            {profile.isAdminMode ? 'Preview Mode: ON' : 'Preview Mode: OFF'}
          </Button>
        </div>

        {/* Navigation Tabs inside Admin Console */}
        <div className="flex flex-wrap gap-2 border-b border-[var(--border-color)] pb-3">
          <Button
            size="sm"
            variant={activeTab === 'feed' ? 'primary' : 'subtle'}
            onClick={() => setActiveTab('feed')}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Daily Feed Queue ({pendingFeedQueue.length})
          </Button>
          <Button
            size="sm"
            variant={activeTab === 'paste' ? 'primary' : 'subtle'}
            onClick={() => setActiveTab('paste')}
          >
            <Wand2 className="h-3.5 w-3.5" />
            Smart Paste &amp; Add
          </Button>
          <Button
            size="sm"
            variant={activeTab === 'manage' ? 'primary' : 'subtle'}
            onClick={() => setActiveTab('manage')}
          >
            Manage Live ({internships.length + teams.length + abstracts.length})
          </Button>
        </div>

        {/* TAB 1: Daily Feed Queue */}
        {activeTab === 'feed' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[var(--text-muted)]">
                Simulated daily sync from GitHub Internships, Devfolio, and Alumni feeds. Click
                Approve to publish live in 1 click.
              </p>
              <Button size="sm" variant="outline" onClick={syncDailyFeed}>
                <RefreshCw className="h-3.5 w-3.5" />
                Sync Today&apos;s Feeds
              </Button>
            </div>

            {pendingFeedQueue.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)] p-6 text-center text-xs text-[var(--text-muted)]">
                Queue cleared! Click &ldquo;Sync Today&apos;s Feeds&rdquo; or use Smart Paste to
                publish more.
              </div>
            ) : (
              <div className="space-y-2.5">
                {pendingFeedQueue.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant={item.kind === 'internship' ? 'info' : 'success'}>
                          {item.kind === 'internship' ? 'Internship' : 'Hackathon'}
                        </Badge>
                        <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                          {item.source} · {item.fetchedAt}
                        </span>
                      </div>
                      <Badge variant="warning">{item.categoryOrSeats}</Badge>
                    </div>

                    <h4 className="mt-2 text-sm font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)]">{item.metaOrLeader}</p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{item.summary}</p>

                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => approveFeedItem(item.id)}
                      >
                        <Check className="h-3.5 w-3.5" />
                        Approve &amp; Publish
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => dismissFeedItem(item.id)}
                      >
                        <X className="h-3.5 w-3.5" />
                        Skip
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Smart Paste & Manual Admin Publisher */}
        {activeTab === 'paste' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={publishKind === 'internship' ? 'primary' : 'outline'}
                onClick={() => setPublishKind('internship')}
              >
                New Internship
              </Button>
              <Button
                size="sm"
                variant={publishKind === 'hackathon' ? 'primary' : 'outline'}
                onClick={() => setPublishKind('hackathon')}
              >
                New Hackathon Squad
              </Button>
            </div>

            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3.5">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-[var(--text-primary)]">
                  Smart Paste (LinkedIn / WhatsApp / Devfolio text)
                </label>
                <button
                  type="button"
                  onClick={() =>
                    handleSmartParse(
                      publishKind === 'internship'
                        ? SAMPLE_INTERNSHIP_PASTE
                        : SAMPLE_HACKATHON_PASTE
                    )
                  }
                  className="text-[11px] font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                >
                  Try Sample Paste
                </button>
              </div>
              <textarea
                rows={3}
                value={rawPaste}
                onChange={(e) => setRawPaste(e.target.value)}
                placeholder={
                  publishKind === 'internship'
                    ? 'Paste any job post or Telegram forward here...'
                    : 'Paste any hackathon squad message or Devfolio blurb here...'
                }
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              <div className="mt-2 flex justify-end">
                <Button size="sm" variant="subtle" onClick={() => handleSmartParse()}>
                  <Wand2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Auto-Fill Fields
                </Button>
              </div>
            </div>

            {publishKind === 'internship' ? (
              <form onSubmit={handlePublishInternship} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                      Role Title
                    </label>
                    <input
                      type="text"
                      required
                      value={intTitle}
                      onChange={(e) => setIntTitle(e.target.value)}
                      placeholder="e.g., ML Research Intern — FinTech Lab"
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                      Category
                    </label>
                    <select
                      value={intCategory}
                      onChange={(e) => setIntCategory(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                    >
                      <option value="Data Science">Data Science</option>
                      <option value="Full-Stack">Full-Stack</option>
                      <option value="Analytics">Analytics</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                      Mode · Duration · Stipend
                    </label>
                    <input
                      type="text"
                      value={intMeta}
                      onChange={(e) => setIntMeta(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                      Apply / Role PDF URL (optional)
                    </label>
                    <input
                      type="url"
                      value={intApplyUrl}
                      onChange={(e) => setIntApplyUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                    Short Card Summary
                  </label>
                  <input
                    type="text"
                    value={intDesc}
                    onChange={(e) => setIntDesc(e.target.value)}
                    placeholder="Includes role description PDF and referral checklist."
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                    Role &amp; Referral Notes (1 bullet per line)
                  </label>
                  <textarea
                    rows={2}
                    value={intDetailsText}
                    onChange={(e) => setIntDetailsText(e.target.value)}
                    placeholder="Preferred: Completed ML Foundations + Python"
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="primary" className="w-full">
                  <Plus className="h-4 w-4" />
                  Publish Internship (Admin Only)
                </Button>
              </form>
            ) : (
              <form onSubmit={handlePublishHackathon} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                      Team Name
                    </label>
                    <input
                      type="text"
                      required
                      value={hackName}
                      onChange={(e) => setHackName(e.target.value)}
                      placeholder="e.g., Team NeuralSpark"
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                      Seats Left
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={6}
                      value={hackSeats}
                      onChange={(e) => setHackSeats(Number(e.target.value))}
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                    Problem Statement
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={hackProblem}
                    onChange={(e) => setHackProblem(e.target.value)}
                    placeholder="What is the squad building?"
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                    Squad Leader Email
                  </label>
                  <input
                    type="email"
                    value={hackLeader}
                    onChange={(e) => setHackLeader(e.target.value)}
                    placeholder="leader.bs@student-hub.example"
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="primary" className="w-full">
                  <Plus className="h-4 w-4" />
                  Publish Hackathon Squad (Admin Only)
                </Button>
              </form>
            )}
          </div>
        )}

        {/* TAB 3: Manage Live Listings & Abstracts */}
        {activeTab === 'manage' && (
          <div className="space-y-4">
            <div>
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Live Internships ({internships.length})
              </h4>
              <div className="space-y-1.5">
                {internships.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{item.title}</p>
                      <p className="truncate text-[11px] text-[var(--text-muted)]">{item.meta}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeInternship(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Live Hackathon Squads ({teams.length})
              </h4>
              <div className="space-y-1.5">
                {teams.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{t.name}</p>
                      <p className="truncate text-[11px] text-[var(--text-muted)]">
                        {t.isClosed ? 'Team Closed' : `${t.seatsLeft} seats left`} · {t.leaderEmail}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeHackathonTeam(t.id)}
                      aria-label={`Remove ${t.name}`}
                      className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Abstract Showcase Approvals ({abstracts.length})
              </h4>
              <div className="space-y-1.5">
                {abstracts.map((abs) => (
                  <div
                    key={abs.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{abs.title}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">by {abs.authors}</p>
                    </div>
                    {abs.status === 'Approved for Showcase' ? (
                      <Badge variant="success">Approved</Badge>
                    ) : (
                      <Button size="sm" onClick={() => approveAbstract(abs.id)}>
                        Approve
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
