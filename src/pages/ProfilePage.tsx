import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCircle2, ClipboardCheck, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { PageHeader } from '../components/PageHeader';

export function ProfilePage() {
  const {
    profile,
    updateInterests,
    surveyCompleted,
    completeSurvey,
    resetSurvey,
    events,
    reminderEventIds,
    toggleEventReminder,
  } = useApp();

  const [newTag, setNewTag] = useState('');
  const [surveyOpen, setSurveyOpen] = useState(false);
  const [surveyStep, setSurveyStep] = useState(1);
  const [surveyLevel, setSurveyLevel] = useState('Diploma in Data Science');
  const [surveyGoal, setSurveyGoal] = useState('Mock tests & peer revision');

  const savedReminderEvents = events.filter((e) => reminderEventIds.includes(e.id));

  const handleAddInterest = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newTag.trim();
    if (!cleaned) return;
    if (!profile.interests.includes(cleaned)) {
      updateInterests([...profile.interests, cleaned]);
    }
    setNewTag('');
  };

  const handleRemoveInterest = (tag: string) => {
    updateInterests(profile.interests.filter((t) => t !== tag));
  };

  const handleFinishSurvey = () => {
    completeSurvey();
    setSurveyOpen(false);
    setSurveyStep(1);
  };

  return (
    <div>
      <PageHeader
        title="Profile"
        subtitle="Your community identity, selected domain, and saved reminders."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {/* Left Card: Identity & Editable Interests */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-2xl font-extrabold text-amber-950 shadow-md"
              aria-label="Avatar for Priya Sharma"
            >
              PS
            </div>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {profile.name}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">{profile.subtitle}</p>
              <div className="mt-2">
                <Badge variant="info">Domain: {profile.domain}</Badge>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--border-color)] pt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Interests
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.interests.map((tag, idx) => (
                <span
                  key={tag}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="animate-chip-in inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveInterest(tag)}
                    aria-label={`Remove ${tag}`}
                    className="rounded-full p-0.5 text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-rose-500 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>

            <form onSubmit={handleAddInterest} className="mt-4 flex gap-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add an interest tag (e.g., MLT)"
                className="flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              <Button type="submit" size="sm" variant="outline">
                <Plus className="h-3.5 w-3.5" />
                Add
              </Button>
            </form>
          </div>
        </section>

        {/* Right Card: Survey & Reminders */}
        <section className="space-y-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)]">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                Survey &amp; Reminders
              </h2>
              <Badge variant={surveyCompleted ? 'success' : 'warning'}>
                {surveyCompleted ? 'Survey: Completed' : 'Survey: Pending'}
              </Badge>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {surveyCompleted
                ? 'Thank you for completing the community feedback survey! Your End-Term Proctored Mock Series access is now unlocked.'
                : 'Complete the 2-minute community feedback survey to unlock proctored mock series.'}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {surveyCompleted ? (
                <>
                  <Link to="/mocks">
                    <Button variant="primary" size="sm">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Go to Unlocked Mocks
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" onClick={resetSurvey}>
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Demo Survey
                  </Button>
                </>
              ) : (
                <Button variant="primary" size="sm" onClick={() => setSurveyOpen(true)}>
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  Start Survey
                </Button>
              )}
            </div>
          </div>

          <div className="border-t border-[var(--border-color)] pt-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)]">
                <Bell className="h-4 w-4 text-[var(--accent)]" />
                Saved Reminders ({savedReminderEvents.length})
              </h3>
              <Link
                to="/events"
                className="text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                Browse Events
              </Link>
            </div>

            {savedReminderEvents.length === 0 ? (
              <p className="rounded-xl border border-dashed border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 text-xs text-[var(--text-muted)]">
                No event reminders saved yet. Visit Events and click &ldquo;Set Reminder&rdquo; to
                pin sessions here.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {savedReminderEvents.map((evt) => (
                  <li
                    key={evt.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3"
                  >
                    <div>
                      <p className="text-xs font-bold text-[var(--text-primary)]">{evt.title}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {evt.dateTime} · {evt.mode}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleEventReminder(evt.id)}
                      aria-label={`Remove reminder for ${evt.title}`}
                      className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* Multi-Step Survey Modal */}
      <Modal
        open={surveyOpen}
        onClose={() => setSurveyOpen(false)}
        title="2-Minute Community Feedback Survey"
        subtitle={`Step ${surveyStep} of 2 · Unlocks Proctored Mock Series`}
      >
        {surveyStep === 1 ? (
          <div className="space-y-4">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              1. Which level of the BS program are you currently studying?
            </p>
            <div className="space-y-2">
              {[
                'Qualifier / Foundation Level',
                'Diploma in Programming',
                'Diploma in Data Science',
                'BSc / BS Degree Level',
              ].map((lvl) => (
                <label
                  key={lvl}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-xs font-semibold transition ${
                    surveyLevel === lvl
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                  }`}
                >
                  <input
                    type="radio"
                    name="surveyLevel"
                    checked={surveyLevel === lvl}
                    onChange={() => setSurveyLevel(lvl)}
                    className="accent-[var(--accent)]"
                  />
                  <span>{lvl}</span>
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSurveyOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setSurveyStep(2)}>
                Next Step →
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              2. What helps you most in this community hub?
            </p>
            <div className="space-y-2">
              {[
                'Mock tests & peer revision',
                'DSA sprints & placement prep',
                'Hackathon squads & project partners',
                'Research seminars & paper reviews',
              ].map((goal) => (
                <label
                  key={goal}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-xs font-semibold transition ${
                    surveyGoal === goal
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                  }`}
                >
                  <input
                    type="radio"
                    name="surveyGoal"
                    checked={surveyGoal === goal}
                    onChange={() => setSurveyGoal(goal)}
                    className="accent-[var(--accent)]"
                  />
                  <span>{goal}</span>
                </label>
              ))}
            </div>
            <div className="flex justify-between gap-2">
              <Button variant="outline" onClick={() => setSurveyStep(1)}>
                ← Back
              </Button>
              <Button variant="primary" onClick={handleFinishSurvey}>
                Submit &amp; Unlock Mocks
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
