import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  EXTRA_SYNC_FEED_BATCH,
  SEED_ABSTRACTS,
  SEED_EVENTS,
  SEED_HACKATHON_TEAMS,
  SEED_INTERNSHIPS,
  SEED_LOBBY_MESSAGES,
  SEED_MOCKS,
  SEED_PENDING_FEED,
  SEED_PROFILE,
  SEED_QNA,
} from '../data/seedData';
import {
  AbstractSubmission,
  BadgeVariant,
  ColorSchemeId,
  EventItem,
  HackathonTeam,
  InternshipItem,
  LobbyMessage,
  MockItem,
  PendingFeedItem,
  QnaQuestion,
  ThemeMode,
  UserProfile,
} from '../types';

const STORAGE_KEYS = {
  theme: 'iitm_bs_hub_theme_mode',
  scheme: 'iitm_bs_hub_color_scheme',
  reminders: 'iitm_bs_hub_reminders',
  joinedGroups: 'iitm_bs_hub_joined_groups',
  surveyCompleted: 'iitm_bs_hub_survey_completed',
  teams: 'iitm_bs_hub_hackathon_teams',
  internships: 'iitm_bs_hub_internships',
  pendingFeed: 'iitm_bs_hub_pending_feed',
  qna: 'iitm_bs_hub_qna',
  abstracts: 'iitm_bs_hub_abstracts',
  profile: 'iitm_bs_hub_profile',
  mocks: 'iitm_bs_hub_mocks',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

interface AppContextValue {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleThemeMode: () => void;
  colorScheme: ColorSchemeId;
  setColorScheme: (scheme: ColorSchemeId) => void;

  profile: UserProfile;
  signIn: (name?: string, email?: string) => void;
  signOut: () => void;
  toggleAdminMode: () => void;
  updateInterests: (interests: string[]) => void;

  joinedGroupIds: string[];
  toggleJoinGroup: (groupId: string) => void;

  events: EventItem[];
  reminderEventIds: string[];
  toggleEventReminder: (eventId: string) => void;

  surveyCompleted: boolean;
  completeSurvey: () => void;
  resetSurvey: () => void;

  teams: HackathonTeam[];
  requestTeamSeat: (teamId: string, role: string) => { ok: boolean; message: string };
  closeTeam: (teamId: string) => void;
  reopenDemoTeam: (teamId: string) => void;
  addHackathonTeam: (team: Omit<HackathonTeam, 'id' | 'isClosed' | 'maxSeats' | 'requestedRoles'>) => void;
  removeHackathonTeam: (teamId: string) => void;

  internships: InternshipItem[];
  addInternship: (item: Omit<InternshipItem, 'id'>) => void;
  removeInternship: (id: string) => void;

  pendingFeedQueue: PendingFeedItem[];
  syncDailyFeed: () => void;
  approveFeedItem: (id: string) => void;
  dismissFeedItem: (id: string) => void;

  mocks: MockItem[];
  updateMockAnswered: (mockId: string, answered: number) => void;

  questions: QnaQuestion[];
  toggleUpvote: (questionId: string) => void;
  addQuestion: (title: string, courseTag: string, body: string) => void;
  addReply: (questionId: string, body: string) => void;

  lobbyMessages: LobbyMessage[];
  sendLobbyMessage: (text: string) => void;

  abstracts: AbstractSubmission[];
  submitAbstract: (title: string, authors: string, abstractText: string) => void;
  approveAbstract: (id: string) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    const saved = readStorage<ThemeMode>(STORAGE_KEYS.theme, 'dark');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [colorScheme, setColorSchemeState] = useState<ColorSchemeId>(() =>
    readStorage<ColorSchemeId>(STORAGE_KEYS.scheme, 'warm-brown')
  );

  const [profile, setProfile] = useState<UserProfile>(() =>
    readStorage<UserProfile>(STORAGE_KEYS.profile, SEED_PROFILE)
  );

  const [joinedGroupIds, setJoinedGroupIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.joinedGroups, [])
  );

  const [reminderEventIds, setReminderEventIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.reminders, [])
  );

  const [surveyCompleted, setSurveyCompleted] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.surveyCompleted, false)
  );

  const [teams, setTeams] = useState<HackathonTeam[]>(() =>
    readStorage<HackathonTeam[]>(STORAGE_KEYS.teams, SEED_HACKATHON_TEAMS)
  );

  const [internships, setInternships] = useState<InternshipItem[]>(() =>
    readStorage<InternshipItem[]>(STORAGE_KEYS.internships, SEED_INTERNSHIPS)
  );

  const [pendingFeedQueue, setPendingFeedQueue] = useState<PendingFeedItem[]>(() =>
    readStorage<PendingFeedItem[]>(STORAGE_KEYS.pendingFeed, SEED_PENDING_FEED)
  );

  const [mocks, setMocks] = useState<MockItem[]>(() =>
    readStorage<MockItem[]>(STORAGE_KEYS.mocks, SEED_MOCKS)
  );

  const [questions, setQuestions] = useState<QnaQuestion[]>(() =>
    readStorage<QnaQuestion[]>(STORAGE_KEYS.qna, SEED_QNA)
  );

  const [lobbyMessages, setLobbyMessages] = useState<LobbyMessage[]>(SEED_LOBBY_MESSAGES);

  const [abstracts, setAbstracts] = useState<AbstractSubmission[]>(() =>
    readStorage<AbstractSubmission[]>(STORAGE_KEYS.abstracts, SEED_ABSTRACTS)
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
    document.documentElement.setAttribute('data-scheme', colorScheme);
    writeStorage(STORAGE_KEYS.theme, themeMode);
    writeStorage(STORAGE_KEYS.scheme, colorScheme);
  }, [themeMode, colorScheme]);

  useEffect(() => writeStorage(STORAGE_KEYS.profile, profile), [profile]);
  useEffect(() => writeStorage(STORAGE_KEYS.joinedGroups, joinedGroupIds), [joinedGroupIds]);
  useEffect(() => writeStorage(STORAGE_KEYS.reminders, reminderEventIds), [reminderEventIds]);
  useEffect(() => writeStorage(STORAGE_KEYS.surveyCompleted, surveyCompleted), [surveyCompleted]);
  useEffect(() => writeStorage(STORAGE_KEYS.teams, teams), [teams]);
  useEffect(() => writeStorage(STORAGE_KEYS.internships, internships), [internships]);
  useEffect(() => writeStorage(STORAGE_KEYS.pendingFeed, pendingFeedQueue), [pendingFeedQueue]);
  useEffect(() => writeStorage(STORAGE_KEYS.mocks, mocks), [mocks]);
  useEffect(() => writeStorage(STORAGE_KEYS.qna, questions), [questions]);
  useEffect(() => writeStorage(STORAGE_KEYS.abstracts, abstracts), [abstracts]);

  const setThemeMode = (mode: ThemeMode) => setThemeModeState(mode);
  const toggleThemeMode = () => setThemeModeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const setColorScheme = (scheme: ColorSchemeId) => setColorSchemeState(scheme);

  const signIn = (name?: string, email?: string) => {
    setProfile((prev) => ({
      ...prev,
      name: name?.trim() || prev.name,
      email: email?.trim() || prev.email,
      isSignedIn: true,
    }));
    showToast(`Signed in as ${name?.trim() || profile.name}`);
  };

  const signOut = () => {
    setProfile((prev) => ({ ...prev, isSignedIn: false, isAdminMode: false }));
    showToast('Signed out of community prototype session');
  };

  const toggleAdminMode = () => {
    setProfile((prev) => {
      const next = !prev.isAdminMode;
      showToast(next ? 'Admin preview mode enabled' : 'Admin preview mode disabled');
      return { ...prev, isAdminMode: next };
    });
  };

  const updateInterests = (interests: string[]) => {
    setProfile((prev) => ({ ...prev, interests }));
  };

  const toggleJoinGroup = (groupId: string) => {
    setJoinedGroupIds((prev) => {
      const exists = prev.includes(groupId);
      const next = exists ? prev.filter((id) => id !== groupId) : [...prev, groupId];
      showToast(exists ? 'Removed group from your joined list' : 'Marked group as joined!');
      return next;
    });
  };

  const toggleEventReminder = (eventId: string) => {
    setReminderEventIds((prev) => {
      const exists = prev.includes(eventId);
      const next = exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
      showToast(exists ? 'Reminder removed from Profile' : 'Reminder saved to your Profile!');
      return next;
    });
  };

  const completeSurvey = () => {
    setSurveyCompleted(true);
    showToast('Survey completed! Proctored Mock Series is now unlocked.');
  };

  const resetSurvey = () => {
    setSurveyCompleted(false);
    showToast('Survey status reset to Pending.');
  };

  const requestTeamSeat = (teamId: string, role: string) => {
    const trimmed = role.trim();
    if (!trimmed) {
      return { ok: false, message: 'Please enter your preferred role before requesting a seat.' };
    }
    let outcome = { ok: false, message: 'Team is already closed.' };
    setTeams((prev) =>
      prev.map((team) => {
        if (team.id !== teamId) return team;
        if (team.isClosed || team.seatsLeft <= 0) {
          return team;
        }
        const nextSeats = Math.max(0, team.seatsLeft - 1);
        const nowClosed = nextSeats === 0;
        outcome = {
          ok: true,
          message: nowClosed
            ? `Seat requested for "${trimmed}"! Team is now full and marked closed.`
            : `Seat requested for "${trimmed}"! ${nextSeats} seat left.`,
        };
        return {
          ...team,
          seatsLeft: nextSeats,
          isClosed: nowClosed,
          closedMessage: nowClosed
            ? 'This team has reached full capacity and is no longer accepting applications.'
            : team.closedMessage,
          requestedRoles: [...(team.requestedRoles || []), trimmed],
        };
      })
    );
    if (outcome.ok) showToast(outcome.message);
    return outcome;
  };

  const closeTeam = (teamId: string) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? {
              ...team,
              seatsLeft: 0,
              isClosed: true,
              closedMessage:
                'This team has been closed by the squad lead and is no longer accepting applications.',
            }
          : team
      )
    );
    showToast('Team marked as closed.');
  };

  const reopenDemoTeam = (teamId: string) => {
    const seed = SEED_HACKATHON_TEAMS.find((t) => t.id === teamId);
    if (!seed) return;
    setTeams((prev) => prev.map((t) => (t.id === teamId ? { ...seed } : t)));
    showToast(`${seed.name} reset to initial seats.`);
  };

  const addHackathonTeam = (
    team: Omit<HackathonTeam, 'id' | 'isClosed' | 'maxSeats' | 'requestedRoles'>
  ) => {
    const newTeam: HackathonTeam = {
      ...team,
      id: `team-${Date.now()}`,
      maxSeats: Math.max(team.seatsLeft, 4),
      isClosed: team.seatsLeft <= 0,
      requestedRoles: [],
    };
    setTeams((prev) => [newTeam, ...prev]);
    showToast(`Published "${newTeam.name}" to Hackathons (Admin)`);
  };

  const removeHackathonTeam = (teamId: string) => {
    setTeams((prev) => prev.filter((t) => t.id !== teamId));
    showToast('Removed hackathon squad');
  };

  const addInternship = (item: Omit<InternshipItem, 'id'>) => {
    const newItem: InternshipItem = {
      ...item,
      id: `int-${Date.now()}`,
    };
    setInternships((prev) => [newItem, ...prev]);
    showToast(`Published "${newItem.title}" to Internships (Admin)`);
  };

  const removeInternship = (id: string) => {
    setInternships((prev) => prev.filter((i) => i.id !== id));
    showToast('Removed internship opening');
  };

  const syncDailyFeed = () => {
    let addedCount = 0;
    setPendingFeedQueue((prev) => {
      const existingIds = new Set(prev.map((p) => p.id));
      const fresh = EXTRA_SYNC_FEED_BATCH.filter((item) => !existingIds.has(item.id));
      addedCount = fresh.length;
      if (fresh.length === 0) return prev;
      return [...fresh, ...prev];
    });
    showToast(
      addedCount > 0
        ? `Synced ${addedCount} new items from external feeds into Pending Queue`
        : 'Daily feeds already synced — queue is up to date!'
    );
  };

  const approveFeedItem = (id: string) => {
    const target = pendingFeedQueue.find((f) => f.id === id);
    if (!target) return;

    if (target.kind === 'internship') {
      const cat = target.categoryOrSeats;
      const variant: BadgeVariant =
        cat === 'Data Science' ? 'info' : cat === 'Analytics' ? 'warning' : 'success';
      addInternship({
        category: cat,
        categoryVariant: variant,
        title: target.title,
        meta: target.metaOrLeader,
        description: target.summary,
        ctaLabel: target.applyUrl ? 'View Role PDF' : 'Read Details',
        details: target.details,
        applyUrl: target.applyUrl,
      });
    } else {
      const seatsNum = parseInt(target.categoryOrSeats, 10) || 2;
      addHackathonTeam({
        name: target.title,
        seatsLeft: seatsNum,
        problem: target.summary,
        leaderEmail: target.metaOrLeader,
      });
    }

    setPendingFeedQueue((prev) => prev.filter((f) => f.id !== id));
  };

  const dismissFeedItem = (id: string) => {
    setPendingFeedQueue((prev) => prev.filter((f) => f.id !== id));
    showToast('Skipped feed item');
  };

  const updateMockAnswered = (mockId: string, answered: number) => {
    setMocks((prev) =>
      prev.map((m) => {
        if (m.id !== mockId) return m;
        const clamped = Math.min(m.total, Math.max(0, answered));
        return {
          ...m,
          answered: clamped,
          status: clamped >= m.total ? 'Completed' : clamped > 0 ? 'In Progress' : 'Ready',
          statusVariant: clamped >= m.total ? 'success' : clamped > 0 ? 'warning' : 'success',
          actionLabel: clamped >= m.total ? 'Review Answers' : clamped > 0 ? 'Resume Mock' : 'Start Mock',
        };
      })
    );
  };

  const toggleUpvote = (questionId: string) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== questionId) return q;
        const nextUpvoted = !q.upvotedByMe;
        return {
          ...q,
          upvotedByMe: nextUpvoted,
          upvotes: nextUpvoted ? q.upvotes + 1 : Math.max(0, q.upvotes - 1),
        };
      })
    );
  };

  const addQuestion = (title: string, courseTag: string, body: string) => {
    const newQ: QnaQuestion = {
      id: `qna-${Date.now()}`,
      courseTag: courseTag.trim().toUpperCase() || 'GENERAL',
      timeAgo: 'Just now',
      title: title.trim(),
      body: body.trim(),
      upvotes: 1,
      upvotedByMe: true,
      replyCount: 0,
      replies: [],
    };
    setQuestions((prev) => [newQ, ...prev]);
    showToast('Question posted to Q&A Board!');
  };

  const addReply = (questionId: string, body: string) => {
    const trimmed = body.trim();
    if (!trimmed) return;
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              replyCount: q.replyCount + 1,
              replies: [
                ...q.replies,
                {
                  id: `rep-${Date.now()}`,
                  author: `${profile.name.split(' ')[0]} · You`,
                  timeAgo: 'Just now',
                  body: trimmed,
                },
              ],
            }
          : q
      )
    );
    showToast('Reply added!');
  };

  const sendLobbyMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    setLobbyMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: profile.name.split(' ')[0] || 'You',
        text: trimmed,
        time: timeStr,
      },
    ]);
  };

  const submitAbstract = (title: string, authors: string, abstractText: string) => {
    const newAbs: AbstractSubmission = {
      id: `abs-${Date.now()}`,
      status: 'Pending admin approval',
      title: title.trim(),
      authors: authors.trim(),
      submittedLabel: 'Submitted just now',
      format: 'IEEE Conference Format',
      abstractText: abstractText.trim(),
    };
    setAbstracts((prev) => [newAbs, ...prev]);
    showToast('Abstract submitted for student moderator review!');
  };

  const approveAbstract = (id: string) => {
    setAbstracts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Approved for Showcase' } : a))
    );
    showToast('Abstract marked as Approved (Admin preview)');
  };

  return (
    <AppContext.Provider
      value={{
        themeMode,
        setThemeMode,
        toggleThemeMode,
        colorScheme,
        setColorScheme,
        profile,
        signIn,
        signOut,
        toggleAdminMode,
        updateInterests,
        joinedGroupIds,
        toggleJoinGroup,
        events: SEED_EVENTS,
        reminderEventIds,
        toggleEventReminder,
        surveyCompleted,
        completeSurvey,
        resetSurvey,
        teams,
        requestTeamSeat,
        closeTeam,
        reopenDemoTeam,
        addHackathonTeam,
        removeHackathonTeam,
        internships,
        addInternship,
        removeInternship,
        pendingFeedQueue,
        syncDailyFeed,
        approveFeedItem,
        dismissFeedItem,
        mocks,
        updateMockAnswered,
        questions,
        toggleUpvote,
        addQuestion,
        addReply,
        lobbyMessages,
        sendLobbyMessage,
        abstracts,
        submitAbstract,
        approveAbstract,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
