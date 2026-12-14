import {
  AbstractSubmission,
  AchievementItem,
  DocumentItem,
  DsaMockItem,
  EventItem,
  GameRoom,
  GroupItem,
  HackathonTeam,
  InternshipItem,
  LobbyMessage,
  MockItem,
  PendingFeedItem,
  QnaQuestion,
  UserProfile,
} from '../types';

export const SEED_GROUPS: GroupItem[] = [
  {
    id: 'grp-foundation',
    category: 'Core',
    categoryVariant: 'info',
    title: 'Foundation & Diploma Study',
    description: 'Daily doubt clearing for Maths, Stats, Python, and MAD I/II.',
    inviteUrl: 'https://chat.whatsapp.com/IITM-BS-Foundation-Diploma-Study',
    membersCount: '1,240+ peers',
  },
  {
    id: 'grp-dsa',
    category: 'Coding',
    categoryVariant: 'warning',
    title: 'DSA & Placement Prep',
    description: 'Weekly LeetCode sprints, resume reviews, and mock interviews.',
    inviteUrl: 'https://chat.whatsapp.com/IITM-BS-DSA-Placement-Prep',
    membersCount: '890+ peers',
  },
  {
    id: 'grp-builders',
    category: 'Builders',
    categoryVariant: 'success',
    title: 'Hackathons & Projects',
    description: 'Find teammates for national hackathons and open-source builds.',
    inviteUrl: 'https://chat.whatsapp.com/IITM-BS-Hackathons-Projects',
    membersCount: '610+ peers',
  },
  {
    id: 'grp-rnd',
    category: 'Coming soon',
    categoryVariant: 'neutral',
    title: 'R&D & Research Circle',
    description: 'Paper reading club and faculty-mentored research collaborations.',
    comingSoon: true,
    membersCount: 'Opening soon',
  },
];

export const SEED_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-dp',
    title: 'Dynamic Programming Cheat Sheet',
    fileType: 'PDF',
    fileSize: '2.4 MB',
    sharedBy: 'Rohan',
    courseTag: 'DSA Prep',
    previewSummary:
      'Compact visual reference covering 1D/2D DP patterns, knapsack variants, LIS, LCS, state compression, and memoization-to-tabulation checklists.',
    topics: ['Knapsack & Subsets', 'Grid Paths', 'Tree DP', 'Time/Space Matrix'],
  },
  {
    id: 'doc-stats2',
    title: 'Statistics II End-Term Past Papers',
    fileType: 'PDF',
    fileSize: '4.1 MB',
    sharedBy: 'Meera',
    courseTag: 'Foundation',
    previewSummary:
      'Compiled student solutions for 2023–2025 Statistics II End-Term papers with step-by-step hypothesis testing, MLE derivations, and confidence interval notes.',
    topics: ['Point Estimation & MLE', 'Hypothesis Testing', 'Chi-Square & ANOVA', 'Solved Mock Sets'],
  },
  {
    id: 'doc-mlf',
    title: 'ML Foundations Revision Notes',
    fileType: 'PDF',
    fileSize: '3.8 MB',
    sharedBy: 'Ananya',
    courseTag: 'Diploma DS',
    previewSummary:
      'Week 1–12 summary sheets covering linear & logistic regression, PCA, bias-variance tradeoff, regularization, and SVM margin intuition.',
    topics: ['Gradient Descent', 'Bias-Variance', 'PCA & SVD', 'SVM & Kernels'],
  },
];

export const SEED_EVENTS: EventItem[] = [
  {
    id: 'evt-dsa-sprint',
    title: 'DSA Weekend Sprint',
    deadline: 'Deadline Aug 15',
    dateTime: 'Sat, Aug 16 · 10:00 AM IST',
    mode: 'Online',
    description: '2-hour timed contest followed by peer editorial walkthrough.',
    homeBlurb: 'Live problem-solving & mock review with senior mentors.',
  },
  {
    id: 'evt-research-seminar',
    title: 'Research Paper Writing Seminar',
    deadline: 'Deadline Aug 21',
    dateTime: 'Fri, Aug 22 · 7:00 PM IST',
    mode: 'Online',
    description: 'IEEE formatting, LaTeX templates, and literature review tips.',
  },
  {
    id: 'evt-bengaluru-meetup',
    title: 'Bengaluru Study Café Meetup',
    deadline: 'Deadline Aug 28',
    dateTime: 'Sun, Aug 30 · 10:00 AM IST',
    mode: 'Indiranagar',
    description: 'Casual co-working and project showcase for local learners.',
  },
];

export const SEED_HACKATHON_TEAMS: HackathonTeam[] = [
  {
    id: 'team-neuralspark',
    name: 'Team NeuralSpark',
    seatsLeft: 2,
    maxSeats: 4,
    problem: 'AI-assisted regional language tutor for rural classrooms.',
    leaderEmail: 'devanshi.bs@student-hub.example',
    isClosed: false,
    requestedRoles: [],
  },
  {
    id: 'team-gridpulse',
    name: 'Team GridPulse',
    seatsLeft: 0,
    maxSeats: 4,
    problem: 'Smart micro-grid load forecasting for campus hostels.',
    leaderEmail: 'rohan.k@student-hub.example',
    isClosed: true,
    closedMessage: 'This team has reached full capacity and is no longer accepting applications.',
    requestedRoles: ['Data Science', 'Backend', 'IoT', 'Frontend'],
  },
];

export const SEED_INTERNSHIPS: InternshipItem[] = [
  {
    id: 'int-ml-fintech',
    category: 'Data Science',
    categoryVariant: 'info',
    title: 'ML Research Intern — FinTech Lab',
    meta: 'Remote · 3 months · Stipend ₹18k/mo',
    description: 'Includes role description PDF and referral checklist.',
    ctaLabel: 'View Role PDF',
    details: [
      'Work on credit-risk feature engineering and explainable tree ensembles.',
      'Preferred: Completed ML Foundations + Python + Pandas/Scikit-learn.',
      'Community referral checklist: attach 1 Kaggle/GitHub notebook + updated BS transcript.',
    ],
  },
  {
    id: 'int-frontend',
    category: 'Full-Stack',
    categoryVariant: 'success',
    title: 'Frontend Developer Intern',
    meta: 'Hybrid (Bengaluru) · 6 months',
    description: 'React, TypeScript, and accessible UI systems.',
    ctaLabel: 'Read Details',
    details: [
      'Build reusable dashboard components and responsive data tables in React + TypeScript.',
      'Preferred: MAD I/II project or equivalent React portfolio.',
      'Flexible exam leave policy during IITM BS Quiz 1/2 and End-Term weekends.',
    ],
  },
  {
    id: 'int-bda',
    category: 'Analytics',
    categoryVariant: 'warning',
    title: 'Business Data Analyst Intern',
    meta: 'Remote · 4 months · SQL & Python',
    description: 'Open to Diploma & Degree level BS students.',
    ctaLabel: 'View Role PDF',
    details: [
      'Write analytical SQL queries, cohort retention dashboards, and A/B test readouts.',
      'Open to learners who have finished DBMS and Business Data Management (BDM).',
      'Includes mentorship from a 2023-batch BS alumnus.',
    ],
  },
];

export const SEED_MOCKS: MockItem[] = [
  {
    id: 'mock-maths2',
    status: 'In Progress',
    statusVariant: 'warning',
    title: 'Maths II — Quiz 2 Mock',
    timerText: '32:14 left',
    timerSeconds: 32 * 60 + 14,
    answered: 13,
    total: 20,
    actionLabel: 'Resume Mock',
  },
  {
    id: 'mock-bdm',
    status: 'Ready',
    statusVariant: 'success',
    title: 'BDM — End-Term Practice',
    metaText: '45 mins · 25 Qs',
    answered: 0,
    total: 25,
    actionLabel: 'Start Mock',
  },
];

export const SEED_DSA_MOCKS: DsaMockItem[] = [
  {
    id: 'dsa-mock-8',
    badge: 'Live Round',
    badgeVariant: 'danger',
    title: 'DSA Mock Test #8 — Trees & Graphs',
    timerText: '54:00 remaining',
    solved: 2,
    total: 4,
    stack: 'Python / C++',
    actionLabel: 'Continue Test',
  },
  {
    id: 'dsa-grand-3',
    badge: 'Eligible Members Only',
    badgeVariant: 'neutral',
    title: 'Placement Grand Mock #3',
    metaText: '90 mins · 3 Hard Qs',
    description: 'Locked for members with at least 3 completed weekly DSA sprints.',
    locked: true,
    actionLabel: 'Locked · Complete 1 more sprint',
  },
];

export const SEED_QNA: QnaQuestion[] = [
  {
    id: 'qna-mlt-svm',
    courseTag: 'MLT',
    timeAgo: '2h ago',
    title: 'How to build intuition for Kernel Trick in SVM?',
    body: 'Best visual resource or lecture timestamp for Week 5?',
    upvotes: 14,
    upvotedByMe: false,
    replyCount: 6,
    replies: [
      {
        id: 'rep-1',
        author: 'Aarav · Degree DS',
        timeAgo: '1h ago',
        body: 'Check Week 5 Lecture 3 around 14:20 — plotting x² on a 1D line lifting into 2D parabola makes the hyperplane separation click instantly.',
      },
      {
        id: 'rep-2',
        author: 'Sneha · Diploma DS',
        timeAgo: '45m ago',
        body: 'Also look at the ML Foundations Revision Notes in Documents — page 9 has the RBF radial bump sketch!',
      },
    ],
  },
  {
    id: 'qna-mad2-redis',
    courseTag: 'MAD II',
    timeAgo: '5h ago',
    title: 'Redis + Celery setup tips on Windows WSL2?',
    body: 'My background worker stops after closing the terminal tab.',
    upvotes: 9,
    upvotedByMe: false,
    replyCount: 4,
    replies: [
      {
        id: 'rep-3',
        author: 'Vikram · MAD Mentor',
        timeAgo: '4h ago',
        body: 'Run `sudo service redis-server start` inside Ubuntu WSL2 and keep Celery in a `tmux` session (`tmux new -s worker`) so closing the Windows tab does not kill the process.',
      },
    ],
  },
];

export const SEED_GAME_ROOMS: GameRoom[] = [
  {
    id: 'game-brick',
    type: 'Public Room',
    typeVariant: 'success',
    name: 'Brick Breaker',
    players: 4,
    maxPlayers: 6,
    watchers: 3,
    actionLabel: 'Join Room',
  },
  {
    id: 'game-2048',
    type: 'Invite-Only',
    typeVariant: 'info',
    name: '2048 Sprint',
    players: 2,
    maxPlayers: 4,
    watchers: 1,
    actionLabel: 'Enter Invite Code',
  },
  {
    id: 'game-wordle',
    type: 'Public Room',
    typeVariant: 'success',
    name: 'Wordle Daily',
    players: 8,
    maxPlayers: 12,
    watchers: 2,
    actionLabel: 'Join Room',
  },
  {
    id: 'game-chess',
    type: 'Unavailable',
    typeVariant: 'neutral',
    name: 'Chess',
    players: 0,
    maxPlayers: 2,
    watchers: 0,
    statusNote: 'Temporarily offline for maintenance',
    actionLabel: 'Unavailable',
  },
];

export const SEED_LOBBY_MESSAGES: LobbyMessage[] = [
  {
    id: 'msg-1',
    sender: 'Rohan',
    text: 'Anyone up for a quick Wordle round after Stats lecture?',
    time: '7:32 PM',
  },
  {
    id: 'msg-2',
    sender: 'Ananya',
    text: 'Joining Brick Breaker in 2mins!',
    time: '7:35 PM',
  },
  {
    id: 'msg-3',
    sender: 'Arjun',
    text: 'GGs everyone, back to Python revision.',
    time: '7:41 PM',
  },
];

export const SEED_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-rohan-dsa',
    category: 'DSA Milestone',
    categoryVariant: 'warning',
    title: 'Rohan Scored 100% on DSA Mock #7',
    summary: 'Solved all 4 graph & DP problems in 68 minutes during the Sunday community round.',
    fullStory:
      'Rohan solved all 4 medium-hard algorithmic challenges with zero penalties during DSA Mock #7. He shared his annotated Python and C++ templates in the Documents section to help Foundation and Diploma peers prepare for upcoming technical screenings.',
    visualType: 'dsa',
    date: 'Aug 2026',
  },
  {
    id: 'ach-ananya-research',
    category: 'Research',
    categoryVariant: 'info',
    title: 'Ananya Presented at National Symposium',
    summary: 'Delivered a peer-reviewed talk on low-resource Tamil ASR fine-tuning.',
    fullStory:
      'Starting from an abstract reviewed right here in Our Abstract, Ananya collaborated with two BS peers to benchmark quantized Whisper adapters on regional educational audio and presented the findings at the National Student AI Symposium.',
    visualType: 'research',
    date: 'July 2026',
  },
  {
    id: 'ach-meera-sih',
    category: 'Hackathon Win',
    categoryVariant: 'success',
    title: "Meera's Team Won SIH 2026",
    summary: 'Built an offline-first agricultural advisory dashboard with 3 teammates from Our Groups.',
    fullStory:
      'Meera formed a cross-batch squad through the Hackathons & Projects WhatsApp group. Over 36 hours, their team shipped a lightweight PWA with crop-disease triage and multilingual voice alerts, taking 1st place in their problem statement track.',
    visualType: 'hackathon',
    date: 'June 2026',
  },
];

export const SEED_ABSTRACTS: AbstractSubmission[] = [
  {
    id: 'abs-rohan-energy',
    status: 'Pending admin approval',
    title: 'Machine Learning for Sustainable Energy',
    authors: 'Rohan',
    submittedLabel: 'Submitted 3 days ago',
    format: 'IEEE Conference Format',
    abstractText:
      'Exploring AI-driven optimization models for renewable energy micro-grids using publicly available load datasets. Currently in queue for student moderator review.',
  },
];

export const SEED_PENDING_FEED: PendingFeedItem[] = [
  {
    id: 'feed-gen-ai-intern',
    kind: 'internship',
    source: 'GitHub Daily Feed',
    fetchedAt: 'Synced 18 mins ago',
    title: 'Applied AI Intern — HealthTech',
    categoryOrSeats: 'Data Science',
    metaOrLeader: 'Remote · 4 months · Stipend ₹22k/mo',
    summary: 'LLM evaluation pipelines, RAG retrieval benchmarks, and FastAPI endpoints.',
    details: [
      'Stack: Python, FastAPI, vector search, and prompt evaluation harnesses.',
      'Great fit for Diploma DS / MLT learners with 1 RAG project.',
      'Verified from daily curated feed · Admin approval required before publishing.',
    ],
    applyUrl: 'https://example.com/apply-healthtech-ai',
  },
  {
    id: 'feed-sih-squad',
    kind: 'hackathon',
    source: 'Devfolio / Unstop Sync',
    fetchedAt: 'Synced 42 mins ago',
    title: 'Team FinSight AI',
    categoryOrSeats: '3 Seats Left',
    metaOrLeader: 'arjun.bs@student-hub.example',
    summary: 'Multilingual UPI fraud & invoice anomaly detector for small merchants.',
    details: ['Looking for 1 Frontend (React), 1 ML, and 1 Backend (Flask/FastAPI) peer.'],
  },
];

export const EXTRA_SYNC_FEED_BATCH: PendingFeedItem[] = [
  {
    id: 'feed-data-eng-intern',
    kind: 'internship',
    source: 'Alumni Referral Feed',
    fetchedAt: 'Just synced',
    title: 'Junior Data Engineer Intern',
    categoryOrSeats: 'Analytics',
    metaOrLeader: 'Hybrid (Pune) · 6 months · Stipend ₹20k/mo',
    summary: 'ETL workflows with DuckDB, dbt, SQL, and automated quality checks.',
    details: [
      'Open to BS students who completed DBMS & BDM.',
      'Includes direct alumni referral instructions after approval.',
    ],
    applyUrl: 'https://example.com/apply-data-eng',
  },
  {
    id: 'feed-climate-hack',
    kind: 'hackathon',
    source: 'MLH / Unstop Sync',
    fetchedAt: 'Just synced',
    title: 'Team EcoPulse',
    categoryOrSeats: '2 Seats Left',
    metaOrLeader: 'meera.ds@student-hub.example',
    summary: 'Satellite NDVI & soil-moisture dashboard for drought early warning.',
    details: ['Need 1 Geospatial/Python peer and 1 UI designer.'],
  },
];

export const SEED_PROFILE: UserProfile = {
  name: 'Priya Sharma',
  subtitle: '2nd Year BS Data Science · Sept 2024 Batch',
  domain: 'Machine Learning',
  interests: ['DSA', 'Python', 'Research', 'Hackathons'],
  email: 'priya.sharma.bs@student-hub.example',
  isSignedIn: false,
  isAdminMode: false,
};
