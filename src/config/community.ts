export interface ThemeSchemeOption {
  id: 'warm-brown';
  label: string;
  swatch: string;
  available: boolean;
}

export const COMMUNITY_CONFIG = {
  brandName: 'IIT Madras BS',
  brandSubtitle: 'Unofficial Community Hub',
  fullTitle: 'IIT Madras BS — Unofficial Community Hub',
  disclaimerFooter:
    '© 2026 IIT Madras BS Unofficial Community Hub · Independent student initiative · Not affiliated with or endorsed by IIT Madras',
  whatsappMainInviteUrl:
    import.meta.env.VITE_WHATSAPP_INVITE_URL ||
    'https://chat.whatsapp.com/IITM-BS-Unofficial-Community-Lobby-Invite',
  announcements: [
    'Unofficial student-run portal · Prototype interface',
    'Independent student initiative · Not affiliated with or endorsed by IIT Madras',
    'Qualifier & End-Term revision notes added to Documents',
    'Community Update: New DSA study group forming for Fall batch — join via Our Groups',
  ],
  themeSchemes: [
    {
      id: 'warm-brown' as const,
      label: 'Warm Brown',
      swatch: '#F5A623',
      available: true,
    },
  ] satisfies ThemeSchemeOption[],
};
