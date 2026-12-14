import React, { useMemo, useState } from 'react';
import { FileCheck2, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

export function OurAbstractPage() {
  const { abstracts, submitAbstract, profile, approveAbstract } = useApp();
  const [title, setTitle] = useState('');
  const [authors, setAuthors] = useState('');
  const [abstractText, setAbstractText] = useState('');

  const wordCount = useMemo(() => {
    const trimmed = abstractText.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [abstractText]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !authors.trim() || !abstractText.trim()) return;
    submitAbstract(title, authors, abstractText);
    setTitle('');
    setAuthors('');
    setAbstractText('');
  };

  return (
    <div>
      <PageHeader
        title="Our Abstract"
        subtitle="Submit IEEE-style student papers and project abstracts for peer showcase."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: IEEE Paper Submission Form */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] lg:col-span-5">
          <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
            IEEE Paper Submission Form
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Accepted abstracts are featured in the student research showcase.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                Paper Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="e.g., Lightweight Transformers for Edge Devices"
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                Authors &amp; Batch
              </label>
              <input
                type="text"
                value={authors}
                onChange={(e) => setAuthors(e.target.value)}
                required
                placeholder="Priya Sharma, Rohan K. (2025 Batch)"
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="text-xs font-semibold text-[var(--text-secondary)]">
                  Abstract (IEEE Format, 150–250 words)
                </label>
                <span
                  className={`text-xs font-bold ${
                    wordCount >= 150 && wordCount <= 250
                      ? 'text-emerald-500'
                      : wordCount > 250
                        ? 'text-rose-500'
                        : 'text-[var(--text-muted)]'
                  }`}
                >
                  {wordCount} / 150–250 words
                </span>
              </div>
              <textarea
                rows={6}
                value={abstractText}
                onChange={(e) => setAbstractText(e.target.value)}
                required
                placeholder="State the problem, methodology, and key findings..."
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" className="w-full">
              <Send className="h-4 w-4" />
              Submit for Review
            </Button>
          </form>
        </section>

        {/* Right: Submitted Abstracts */}
        <section className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              Submitted Abstracts ({abstracts.length})
            </h2>
            {profile.isAdminMode && <Badge variant="warning">Admin Mode Active</Badge>}
          </div>

          {abstracts.map((abs) => {
            const approved = abs.status === 'Approved for Showcase';
            return (
              <Card
                key={abs.id}
                badge={abs.status}
                badgeVariant={approved ? 'success' : 'warning'}
                title={abs.title}
                subtitle={`by ${abs.authors} · ${abs.submittedLabel} · ${abs.format}`}
                description={abs.abstractText}
                actions={
                  profile.isAdminMode && !approved ? (
                    <Button size="sm" variant="outline" onClick={() => approveAbstract(abs.id)}>
                      <FileCheck2 className="h-3.5 w-3.5" />
                      Approve Submission
                    </Button>
                  ) : undefined
                }
              />
            );
          })}
        </section>
      </div>
    </div>
  );
}
