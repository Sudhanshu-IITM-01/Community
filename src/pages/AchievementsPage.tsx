import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, ExternalLink, Sparkles } from 'lucide-react';
import { SEED_ACHIEVEMENTS } from '../data/seedData';
import { AchievementItem } from '../types';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { AchievementVisual } from '../components/Illustrations';
import { Modal } from '../components/Modal';
import { PageHeader } from '../components/PageHeader';
import { ScrambleText } from '../components/ScrambleText';

export function AchievementsPage() {
  const [selected, setSelected] = useState<AchievementItem | null>(null);

  return (
    <div>
      <PageHeader
        title="Achievements"
        subtitle="Celebrating wins, research talks, and hackathon milestones."
        action={
          <Link to="/showcase">
            <Button variant="outline" size="sm">
              <Sparkles className="h-4 w-4 text-[var(--accent)]" />
              3D Prism Showcase ↗
            </Button>
          </Link>
        }
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SEED_ACHIEVEMENTS.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <div>
              <div className="overflow-hidden border-b border-[var(--border-color)]">
                <AchievementVisual type={item.visualType} />
              </div>
              <div className="p-5">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <Badge variant={item.categoryVariant}>
                    <ScrambleText text={item.category} />
                  </Badge>
                  <span className="text-xs font-medium text-[var(--text-muted)]">{item.date}</span>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.summary}</p>
              </div>
            </div>

            <div className="px-5 pb-5">
              <Button size="sm" variant="primary" onClick={() => setSelected(item)}>
                <ExternalLink className="h-3.5 w-3.5" />
                View Full
              </Button>
            </div>
          </article>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        subtitle={selected ? `${selected.category} · ${selected.date}` : undefined}
      >
        {selected && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-xl border border-[var(--border-color)]">
              <AchievementVisual type={selected.visualType} />
            </div>
            <Badge variant={selected.categoryVariant}>
              <Award className="h-3.5 w-3.5" />
              Community Spotlight
            </Badge>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {selected.fullStory}
            </p>
            <div className="flex justify-end">
              <Button variant="primary" onClick={() => setSelected(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
