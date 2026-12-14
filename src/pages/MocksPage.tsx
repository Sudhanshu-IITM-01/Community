import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Lock, Play, ShieldCheck, Unlock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MockItem } from '../types';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { PageHeader } from '../components/PageHeader';
import { ProgressBar } from '../components/ProgressBar';

function formatCountdown(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')} left`;
}

export function MocksPage() {
  const { mocks, updateMockAnswered, surveyCompleted, showToast } = useApp();
  const [mathsSeconds, setMathsSeconds] = useState(32 * 60 + 14);
  const [activeMock, setActiveMock] = useState<MockItem | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setMathsSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const currentModalMock = activeMock
    ? mocks.find((m) => m.id === activeMock.id) || activeMock
    : null;

  return (
    <div>
      <PageHeader
        title="Mocks"
        subtitle="Timed practice quizzes for Foundation, Diploma, and Degree courses."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {mocks.map((mock) => {
          const isTimed = mock.id === 'mock-maths2';
          return (
            <Card
              key={mock.id}
              badge={mock.status}
              badgeVariant={mock.statusVariant}
              badgeRight={
                isTimed ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-muted)] px-2.5 py-1 text-xs font-bold text-[var(--accent)]">
                    <Clock className="h-3.5 w-3.5" />
                    {formatCountdown(mathsSeconds)}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {mock.metaText}
                  </span>
                )
              }
              title={mock.title}
              actions={
                <Button variant="primary" size="sm" onClick={() => setActiveMock(mock)}>
                  <Play className="h-3.5 w-3.5" />
                  {mock.actionLabel}
                </Button>
              }
            >
              <div className="mt-4 space-y-2">
                <ProgressBar value={mock.answered} max={mock.total} />
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {mock.answered === 0
                    ? 'Not started yet'
                    : `${mock.answered} of ${mock.total} questions answered`}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Restricted / Unlocked Banner Card */}
      <section className="mt-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-[var(--shadow-card)]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2.5">
            <Badge variant={surveyCompleted ? 'success' : 'neutral'}>
              {surveyCompleted ? (
                <>
                  <Unlock className="h-3.5 w-3.5" />
                  Eligible · Unlocked
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" />
                  Restricted Access
                </>
              )}
            </Badge>
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
              End-Term Proctored Mock Series
            </h2>
            <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
              {surveyCompleted
                ? 'Your community profile survey is verified! Full-length simulated End-Term papers for Maths II, Stats II, and MLT are unlocked.'
                : 'Available only to verified community members who have completed their profile survey.'}
            </p>
          </div>

          <div className="shrink-0">
            {surveyCompleted ? (
              <Button
                variant="primary"
                size="lg"
                onClick={() => showToast('Launched End-Term Proctored Mock Series lobby!')}
              >
                <ShieldCheck className="h-4 w-4" />
                Eligible · Start Series
              </Button>
            ) : (
              <Link to="/profile">
                <Button variant="outline" size="lg">
                  <Lock className="h-4 w-4" />
                  Verify Eligibility
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Mock Practice Modal */}
      <Modal
        open={Boolean(currentModalMock)}
        onClose={() => setActiveMock(null)}
        title={currentModalMock?.title || ''}
        subtitle="Interactive prototype quiz runner"
      >
        {currentModalMock && (
          <div className="space-y-4">
            <ProgressBar
              value={currentModalMock.answered}
              max={currentModalMock.total}
              label={`${currentModalMock.answered} of ${currentModalMock.total} questions answered`}
            />

            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Sample Question #{Math.min(currentModalMock.total, currentModalMock.answered + 1)}
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                Which condition guarantees the existence of a unique solution for a system{' '}
                <code className="rounded bg-[var(--bg-muted)] px-1.5 py-0.5 text-xs">Ax = b</code>{' '}
                when A is a square matrix?
              </p>
              <div className="mt-3 space-y-2 text-xs">
                {[
                  'Rank(A) equals the number of columns (full rank)',
                  'A has at least one zero row',
                  'Determinant of A is strictly zero',
                ].map((opt, i) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      updateMockAnswered(currentModalMock.id, currentModalMock.answered + 1);
                      showToast(`Saved response (${String.fromCharCode(65 + i)})`);
                    }}
                    className="flex w-full items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2.5 text-left font-medium hover:border-[var(--accent)] cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setActiveMock(null)}>
                Save &amp; Exit
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
