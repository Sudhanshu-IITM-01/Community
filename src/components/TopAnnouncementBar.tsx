import { Sparkles } from 'lucide-react';
import { COMMUNITY_CONFIG } from '../config/community';

export function TopAnnouncementBar() {
  const items = COMMUNITY_CONFIG.announcements;

  return (
    <div
      className="relative z-50 w-full overflow-hidden border-b border-[var(--border-color)] bg-[var(--ticker-bg)] text-[var(--ticker-text)]"
      role="region"
      aria-label="Community announcements"
    >
      <div className="animate-marquee py-1.5 text-[11px] font-medium tracking-wide">
        {[0, 1].map((dupIdx) => (
          <div key={dupIdx} className="flex shrink-0 items-center">
            {items.map((text, idx) => (
              <span
                key={`${dupIdx}-${idx}`}
                className="mx-6 inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Sparkles className="h-3 w-3 shrink-0 text-[var(--accent)]" />
                <span>{text}</span>
                <span className="ml-4 opacity-25">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
