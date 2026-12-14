export type BadgeVariant = 'info' | 'success' | 'warning' | 'neutral' | 'danger';

export type ThemeMode = 'light' | 'dark';
export type ColorSchemeId = 'warm-brown';

export interface GroupItem {
  id: string;
  category: string;
  categoryVariant: BadgeVariant;
  title: string;
  description: string;
  inviteUrl?: string;
  comingSoon?: boolean;
  membersCount?: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  fileType: string;
  fileSize: string;
  sharedBy: string;
  courseTag: string;
  previewSummary: string;
  topics: string[];
}

export interface EventItem {
  id: string;
  title: string;
  deadline: string;
  dateTime: string;
  mode: string;
  description: string;
  homeBlurb?: string;
}

export interface HackathonTeam {
  id: string;
  name: string;
  seatsLeft: number;
  maxSeats: number;
  problem: string;
  leaderEmail: string;
  isClosed: boolean;
  closedMessage?: string;
  requestedRoles?: string[];
}

export interface InternshipItem {
  id: string;
  category: string;
  categoryVariant: BadgeVariant;
  title: string;
  meta: string;
  description: string;
  ctaLabel: string;
  details: string[];
  applyUrl?: string;
}

export interface PendingFeedItem {
  id: string;
  kind: 'internship' | 'hackathon';
  source: string;
  fetchedAt: string;
  title: string;
  categoryOrSeats: string;
  metaOrLeader: string;
  summary: string;
  details: string[];
  applyUrl?: string;
}

export interface MockItem {
  id: string;
  status: string;
  statusVariant: BadgeVariant;
  title: string;
  timerText?: string;
  timerSeconds?: number;
  metaText?: string;
  answered: number;
  total: number;
  actionLabel: string;
}

export interface DsaMockItem {
  id: string;
  badge: string;
  badgeVariant: BadgeVariant;
  title: string;
  timerText?: string;
  metaText?: string;
  solved?: number;
  total?: number;
  stack?: string;
  description?: string;
  locked?: boolean;
  actionLabel: string;
}

export interface QnaReply {
  id: string;
  author: string;
  timeAgo: string;
  body: string;
}

export interface QnaQuestion {
  id: string;
  courseTag: string;
  timeAgo: string;
  title: string;
  body: string;
  upvotes: number;
  upvotedByMe?: boolean;
  replies: QnaReply[];
  replyCount: number;
}

export interface GameRoom {
  id: string;
  type: 'Public Room' | 'Invite-Only' | 'Unavailable';
  typeVariant: BadgeVariant;
  name: string;
  players: number;
  maxPlayers: number;
  watchers: number;
  statusNote?: string;
  actionLabel: string;
}

export interface LobbyMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
}

export interface AchievementItem {
  id: string;
  category: string;
  categoryVariant: BadgeVariant;
  title: string;
  summary: string;
  fullStory: string;
  visualType: 'dsa' | 'research' | 'hackathon';
  date: string;
}

export interface AbstractSubmission {
  id: string;
  status: string;
  title: string;
  authors: string;
  submittedLabel: string;
  format: string;
  abstractText: string;
}

export interface UserProfile {
  name: string;
  subtitle: string;
  domain: string;
  interests: string[];
  email: string;
  isSignedIn: boolean;
  isAdminMode: boolean;
}
