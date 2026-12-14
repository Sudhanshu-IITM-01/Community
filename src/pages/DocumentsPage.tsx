import { useMemo, useState } from 'react';
import { Download, Eye, FileText, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SEED_DOCUMENTS } from '../data/seedData';
import { DocumentItem } from '../types';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { PageHeader } from '../components/PageHeader';

export function DocumentsPage() {
  const { showToast } = useApp();
  const [query, setQuery] = useState('');
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEED_DOCUMENTS;
    return SEED_DOCUMENTS.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.sharedBy.toLowerCase().includes(q) ||
        doc.courseTag.toLowerCase().includes(q)
    );
  }, [query]);

  const handleDownload = (doc: DocumentItem) => {
    const content = [
      `IIT Madras BS — Unofficial Community Hub`,
      `Document: ${doc.title}`,
      `Shared by: ${doc.sharedBy} · ${doc.courseTag}`,
      `Format: ${doc.fileType} · ${doc.fileSize}`,
      '',
      'Summary:',
      doc.previewSummary,
      '',
      `Topics Covered: ${doc.topics.join(', ')}`,
      '',
      'Note: Prototype peer-shared study note placeholder.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded study pack for "${doc.title}"`);
  };

  return (
    <div>
      <PageHeader
        title="Documents"
        subtitle="Searchable notes, past papers, and cheat sheets shared by BS peers."
      />

      {/* Search bar */}
      <div className="mb-6 max-w-xl">
        <label htmlFor="doc-search" className="sr-only">
          Search PDFs and subjects
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            id="doc-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search PDFs, subjects..."
            className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] py-3 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] shadow-xs focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Document Grid */}
      {filteredDocs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] p-10 text-center">
          <FileText className="mx-auto h-8 w-8 text-[var(--text-muted)]" />
          <p className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
            No documents matched &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Try searching for &ldquo;DSA&rdquo;, &ldquo;Statistics&rdquo;, &ldquo;ML&rdquo;, or a
            contributor name.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDocs.map((doc) => (
            <Card
              key={doc.id}
              badge={`${doc.fileType} · ${doc.fileSize}`}
              badgeVariant="info"
              title={doc.title}
              subtitle={`Shared by ${doc.sharedBy} · ${doc.courseTag}`}
              description={doc.previewSummary}
              actions={
                <>
                  <Button size="sm" variant="primary" onClick={() => setPreviewDoc(doc)}>
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDownload(doc)}>
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </Button>
                </>
              }
            />
          ))}
        </div>
      )}

      {/* Document Preview Modal */}
      <Modal
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.title || ''}
        subtitle={
          previewDoc ? `Shared by ${previewDoc.sharedBy} · ${previewDoc.courseTag}` : undefined
        }
      >
        {previewDoc && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="info">
                {previewDoc.fileType} · {previewDoc.fileSize}
              </Badge>
              <Badge variant="success">Peer Verified</Badge>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {previewDoc.previewSummary}
            </p>
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Included Sections
              </p>
              <ul className="grid grid-cols-2 gap-2 text-xs font-medium text-[var(--text-primary)]">
                {previewDoc.topics.map((topic) => (
                  <li key={topic} className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setPreviewDoc(null)}>
                Close
              </Button>
              <Button variant="primary" onClick={() => handleDownload(previewDoc)}>
                <Download className="h-4 w-4" />
                Download Notes
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
