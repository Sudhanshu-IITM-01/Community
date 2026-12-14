import { useState } from 'react';
import { Code2, Lock, Play, Terminal, Timer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SEED_DSA_MOCKS } from '../data/seedData';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { PageHeader } from '../components/PageHeader';
import { ProgressBar } from '../components/ProgressBar';

export function DsaMocksPage() {
  const { showToast } = useApp();
  const [liveSolved, setLiveSolved] = useState(2);
  const [runnerOpen, setRunnerOpen] = useState(false);

  return (
    <div>
      <PageHeader
        title="DSA Mocks"
        subtitle="Coding assessment rounds with timer and progress tracking."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {SEED_DSA_MOCKS.map((item) => {
          const isLocked = Boolean(item.locked);
          return (
            <Card
              key={item.id}
              badge={item.badge}
              badgeVariant={item.badgeVariant}
              badgeRight={
                item.timerText ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-2.5 py-1 text-xs font-bold text-rose-600 dark:text-rose-300">
                    <Timer className="h-3.5 w-3.5" />
                    {item.timerText}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {item.metaText}
                  </span>
                )
              }
              title={item.title}
              description={item.description}
              disabled={isLocked}
              actions={
                isLocked ? (
                  <Button disabled variant="subtle">
                    <Lock className="h-3.5 w-3.5" />
                    {item.actionLabel}
                  </Button>
                ) : (
                  <Button variant="primary" size="sm" onClick={() => setRunnerOpen(true)}>
                    <Play className="h-3.5 w-3.5" />
                    {item.actionLabel}
                  </Button>
                )
              }
            >
              {!isLocked && item.total && (
                <div className="mt-4 space-y-2">
                  <ProgressBar value={liveSolved} max={item.total} />
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                    <Code2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {liveSolved}/{item.total} problems solved · {item.stack}
                  </p>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Live Coding Round Modal */}
      <Modal
        open={runnerOpen}
        onClose={() => setRunnerOpen(false)}
        title="DSA Mock Test #8 — Trees & Graphs"
        subtitle="54:00 remaining · Python / C++"
      >
        <div className="space-y-4">
          <ProgressBar
            value={liveSolved}
            max={4}
            label={`${liveSolved} / 4 problems solved`}
          />
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              <Terminal className="h-3.5 w-3.5" />
              Problem {Math.min(4, liveSolved + 1)}: Shortest Path in Weighted Campus Graph
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              Given N study hubs and M bidirectional edges with walking times, compute the minimum
              time from Hub 1 to Hub N using Dijkstra&apos;s algorithm.
            </p>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setRunnerOpen(false)}>
              Back to Rounds
            </Button>
            <Button
              variant="primary"
              disabled={liveSolved >= 4}
              onClick={() => {
                setLiveSolved((prev) => Math.min(4, prev + 1));
                showToast('Test cases passed! Problem marked solved.');
              }}
            >
              {liveSolved >= 4 ? 'All 4 Solved!' : 'Run & Mark Solved'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
