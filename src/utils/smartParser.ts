import { BadgeVariant } from '../types';

export interface ParsedInternshipDraft {
  title: string;
  category: string;
  categoryVariant: BadgeVariant;
  meta: string;
  description: string;
  details: string[];
  applyUrl: string;
}

export interface ParsedHackathonDraft {
  name: string;
  seatsLeft: number;
  problem: string;
  leaderEmail: string;
}

function inferCategory(text: string): { category: string; variant: BadgeVariant } {
  const lower = text.toLowerCase();
  if (/(ml|ai|machine learning|data science|pytorch|scikit|nlp|deep learning)/.test(lower)) {
    return { category: 'Data Science', variant: 'info' };
  }
  if (/(analytics|sql|analyst|bi|tableau|power bi|excel|bdm)/.test(lower)) {
    return { category: 'Analytics', variant: 'warning' };
  }
  return { category: 'Full-Stack', variant: 'success' };
}

/**
 * Extracts structured internship fields from raw LinkedIn / WhatsApp / Telegram text.
 */
export function parseRawInternshipText(raw: string): ParsedInternshipDraft {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim().replace(/^[-•*]\s*/, ''))
    .filter(Boolean);

  const urlMatch = raw.match(/https?:\/\/[^\s)]+/i);
  const applyUrl = urlMatch ? urlMatch[0] : '';

  const stipendMatch = raw.match(/(₹\s?[\d,.]+k?(?:\/mo|\/month)?|\$\s?[\d,.]+|stipend[:\s]+[^|\n,]+)/i);
  const durationMatch = raw.match(/(\d+\s*(?:months?|mos?|weeks?))/i);
  const modeMatch = raw.match(/\b(remote|hybrid(?:\s*\([^)]+\))?|on-?site|bengaluru|bangalore|chennai|delhi|mumbai)\b/i);

  const metaParts = [
    modeMatch ? modeMatch[0] : 'Remote',
    durationMatch ? durationMatch[0] : '3 months',
    stipendMatch ? stipendMatch[0] : '',
  ].filter(Boolean);

  const { category, variant } = inferCategory(raw);

  const firstCleanLine =
    lines[0]?.replace(/https?:\/\/[^\s)]+/gi, '').trim().slice(0, 72) ||
    'New Community Internship Opening';

  const detailLines = lines
    .slice(1)
    .map((l) => l.replace(/https?:\/\/[^\s)]+/gi, '').trim())
    .filter((l) => l.length > 6)
    .slice(0, 4);

  const summaryCandidate =
    detailLines.find(
      (l) => !/^(remote|hybrid|on-?site|stipend|\d+\s*months?)/i.test(l) || l.length > 42
    ) || detailLines[0];

  return {
    title: firstCleanLine,
    category,
    categoryVariant: variant,
    meta: metaParts.join(' · '),
    description:
      summaryCandidate ||
      'Curated admin-verified opening shared for IITM BS Diploma & Degree learners.',
    details:
      detailLines.length > 0
        ? detailLines
        : ['Review eligibility and apply via the official role link.'],
    applyUrl,
  };
}

/**
 * Extracts structured hackathon team fields from raw Unstop / Devfolio / WhatsApp text.
 */
export function parseRawHackathonText(raw: string): ParsedHackathonDraft {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim().replace(/^[-•*]\s*/, ''))
    .filter(Boolean);

  const emailMatch = raw.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
  const seatsMatch = raw.match(/(\d+)\s*(?:seats?|slots?|spots?|members?)/i);

  const firstLine = lines[0]?.slice(0, 50) || 'Team CampusBuilders';
  const name = /team/i.test(firstLine) ? firstLine : `Team ${firstLine}`;
  const problem =
    lines.slice(1).join(' ').slice(0, 160) ||
    lines[0] ||
    'Open innovation track — looking for ML & Full-Stack BS teammates.';

  return {
    name,
    seatsLeft: seatsMatch ? Math.min(6, Math.max(1, Number(seatsMatch[1]))) : 2,
    problem,
    leaderEmail: emailMatch ? emailMatch[0] : 'coordinator.bs@student-hub.example',
  };
}
