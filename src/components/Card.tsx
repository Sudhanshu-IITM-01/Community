import React from 'react';
import { BadgeVariant } from '../types';
import { Badge } from './Badge';

interface CardProps {
  badge?: string;
  badgeVariant?: BadgeVariant;
  badgeRight?: React.ReactNode;
  title?: string;
  subtitle?: string;
  description?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Card({
  badge,
  badgeVariant = 'neutral',
  badgeRight,
  title,
  subtitle,
  description,
  actions,
  children,
  disabled = false,
  className = '',
}: CardProps) {
  return (
    <div
      className={`group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 sm:p-6 shadow-[var(--shadow-card)] transition-all duration-200 ${
        disabled
          ? 'opacity-65 grayscale-[25%]'
          : 'hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]'
      } ${className}`}
    >
      <div>
        {(badge || badgeRight) && (
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            {badge ? <Badge variant={badgeVariant}>{badge}</Badge> : <span />}
            {badgeRight}
          </div>
        )}
        {title && (
          <h3 className="text-[17px] font-bold leading-snug tracking-tight text-[var(--text-primary)]">
            {title}
          </h3>
        )}
        {subtitle && (
          <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">{subtitle}</p>
        )}
        {description && (
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        )}
        {children}
      </div>

      {actions && (
        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-color)] pt-4">
          {actions}
        </div>
      )}
    </div>
  );
}
