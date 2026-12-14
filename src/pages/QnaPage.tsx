import React, { useState } from 'react';
import { ArrowBigUp, MessageSquare, Plus, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { PageHeader } from '../components/PageHeader';

export function QnaPage() {
  const { questions, toggleUpvote, addQuestion, addReply } = useApp();
  const [askOpen, setAskOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [courseTag, setCourseTag] = useState('');
  const [body, setBody] = useState('');

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    addQuestion(title, courseTag || 'CORE', body);
    setTitle('');
    setCourseTag('');
    setBody('');
    setAskOpen(false);
  };

  const handleReplySubmit = (e: React.FormEvent, qId: string) => {
    e.preventDefault();
    const text = replyDrafts[qId] || '';
    if (!text.trim()) return;
    addReply(qId, text);
    setReplyDrafts((prev) => ({ ...prev, [qId]: '' }));
  };

  return (
    <div>
      <PageHeader
        title="Q&A Board"
        subtitle="Ask course doubts, share tips, and upvote helpful answers."
        action={
          <Button variant="primary" onClick={() => setAskOpen(true)}>
            <Plus className="h-4 w-4" />
            Ask Question
          </Button>
        }
      />

      <div className="space-y-4">
        {questions.map((q) => {
          const isExpanded = expandedId === q.id;
          return (
            <article
              key={q.id}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 sm:p-6 shadow-[var(--shadow-card)] transition hover:border-[var(--border-strong)]"
            >
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <Badge variant="info">{q.courseTag}</Badge>
                <span className="text-xs font-medium text-[var(--text-muted)]">{q.timeAgo}</span>
              </div>

              <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                {q.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {q.body}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleUpvote(q.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    q.upvotedByMe
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                  }`}
                >
                  <ArrowBigUp className={`h-4 w-4 ${q.upvotedByMe ? 'fill-current' : ''}`} />
                  ▲ Upvote ({q.upvotes})
                </button>

                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : q.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  {q.replyCount} Replies
                </button>
              </div>

              {isExpanded && (
                <div className="mt-4 space-y-3 border-t border-[var(--border-color)] pt-4">
                  {q.replies.length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)]">
                      No replies yet. Be the first peer to share a tip!
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {q.replies.map((rep) => (
                        <div
                          key={rep.id}
                          className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3"
                        >
                          <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-muted)]">
                            <span>{rep.author}</span>
                            <span>{rep.timeAgo}</span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                            {rep.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <form onSubmit={(e) => handleReplySubmit(e, q.id)} className="flex gap-2">
                    <input
                      type="text"
                      value={replyDrafts[q.id] || ''}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Write a helpful peer reply..."
                      className="flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    <Button type="submit" size="sm" variant="primary">
                      <Send className="h-3.5 w-3.5" />
                      Reply
                    </Button>
                  </form>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Ask Question Modal */}
      <Modal
        open={askOpen}
        onClose={() => setAskOpen(false)}
        title="Ask a Course Question"
        subtitle="Peers and course mentors reply with intuition and lecture timestamps"
      >
        <form onSubmit={handleAskSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
              Question Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="e.g., How to interpret Eigenvalues in PCA?"
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
              Course Tag
            </label>
            <input
              type="text"
              value={courseTag}
              onChange={(e) => setCourseTag(e.target.value)}
              required
              placeholder="e.g., MLT, MAD II, Stats II, PDSA"
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
              Description
            </label>
            <textarea
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              placeholder="Share where you got stuck or which week's lecture you are referring to..."
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setAskOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Post Question
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
