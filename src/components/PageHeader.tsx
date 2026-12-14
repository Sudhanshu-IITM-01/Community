import React from 'react';
import { BadgeVariant } from '../types';
import { Badge } from './Badge';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  badge?: string;
  badgeVariant?: BadgeVariant;
  action?: React.ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  badge,
  badgeVariant = 'warning',
  action,
}: PageHeaderProps) {
  return (
    <div className="mb-7 flex flex-col gap-4 border-b border-[var(--border-color)] pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        {badge && (
          <div className="mb-2.5">
            <Badge variant={badgeVariant}>{badge}</Badge>
          </div>
        )}
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-muted)] sm:text-base">{subtitle}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
