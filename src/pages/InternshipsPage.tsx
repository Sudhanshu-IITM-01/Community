import { useState } from 'react';
import { Briefcase, ExternalLink, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { InternshipItem } from '../types';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { PageHeader } from '../components/PageHeader';

export function InternshipsPage() {
  const { internships } = useApp();
  const [selected, setSelected] = useState<InternshipItem | null>(null);

  return (
    <div>
      <PageHeader
        title="Internships"
        subtitle="Curated admin-verified openings in Data Science, Web Dev, and Research."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {internships.map((item) => (
          <Card
            key={item.id}
            badge={item.category}
            badgeVariant={item.categoryVariant}
            title={item.title}
            subtitle={item.meta}
            description={item.description}
            actions={
              <Button size="sm" variant="primary" onClick={() => setSelected(item)}>
                <FileText className="h-3.5 w-3.5" />
                {item.ctaLabel}
              </Button>
            }
          />
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        subtitle={selected?.meta}
      >
        {selected && (
          <div className="space-y-4">
            <Badge variant={selected.categoryVariant}>{selected.category}</Badge>
            <p className="text-sm text-[var(--text-secondary)]">{selected.description}</p>
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                <Briefcase className="h-3.5 w-3.5 text-[var(--accent)]" />
                Role &amp; Referral Notes
              </p>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-primary)]">
                {selected.details.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end gap-2">
              {selected.applyUrl && (
                <a href={selected.applyUrl} target="_blank" rel="noreferrer">
                  <Button variant="outline">
                    Open Role Link
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </a>
              )}
              <Button variant="primary" onClick={() => setSelected(null)}>
                Got it
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
