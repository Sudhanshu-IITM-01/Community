import { Check, ExternalLink, Lock, QrCode, Users } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { COMMUNITY_CONFIG } from '../config/community';
import { useApp } from '../context/AppContext';
import { SEED_GROUPS } from '../data/seedData';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

export function OurGroupsPage() {
  const { joinedGroupIds, toggleJoinGroup, showToast } = useApp();

  const handleJoinGroup = (id: string, title: string, url?: string) => {
    toggleJoinGroup(id);
    if (url && !joinedGroupIds.includes(id)) {
      showToast(`Opened invite preview for ${title}`);
    }
  };

  return (
    <div>
      <PageHeader
        title="Our Groups"
        subtitle="Join student-led WhatsApp groups to connect with peers, share notes, and collaborate."
      />

      {/* Featured QR Lobby Card */}
      <section className="mb-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-[var(--shadow-card)]">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="space-y-3 md:col-span-8">
            <Badge variant="warning">Scan to Join</Badge>
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Main BS Community Lobby
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Start here to introduce yourself, find batchmates from your city, and get access to
              subject-specific study threads curated by senior BS volunteers.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={COMMUNITY_CONFIG.whatsappMainInviteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex"
              >
                <Button variant="primary">
                  Open Lobby Invite
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <QrCode className="h-3.5 w-3.5 text-[var(--accent)]" />
                Configurable via <code>VITE_WHATSAPP_INVITE_URL</code>
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 md:col-span-4">
            <div className="rounded-xl bg-white p-3 shadow-sm">
              <QRCodeSVG
                value={COMMUNITY_CONFIG.whatsappMainInviteUrl}
                size={144}
                bgColor="#FFFFFF"
                fgColor="#1E1610"
                level="M"
              />
            </div>
            <p className="mt-3 text-center text-xs font-medium text-[var(--text-muted)]">
              Scan with your phone camera to open the main WhatsApp invite.
            </p>
          </div>
        </div>
      </section>

      {/* Group Cards Grid */}
      <section className="grid gap-5 sm:grid-cols-2">
        {SEED_GROUPS.map((group) => {
          const isJoined = joinedGroupIds.includes(group.id);
          return (
            <Card
              key={group.id}
              badge={group.category}
              badgeVariant={group.categoryVariant}
              badgeRight={
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
                  <Users className="h-3.5 w-3.5" />
                  {group.membersCount}
                </span>
              }
              title={group.title}
              description={group.description}
              disabled={group.comingSoon}
              actions={
                group.comingSoon ? (
                  <Button disabled variant="subtle">
                    <Lock className="h-3.5 w-3.5" />
                    Coming soon
                  </Button>
                ) : (
                  <>
                    <Button
                      variant={isJoined ? 'subtle' : 'primary'}
                      onClick={() => handleJoinGroup(group.id, group.title, group.inviteUrl)}
                    >
                      {isJoined ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-500" />
                          Joined on WhatsApp
                        </>
                      ) : (
                        <>
                          Join on WhatsApp
                          <ExternalLink className="h-3.5 w-3.5" />
                        </>
                      )}
                    </Button>
                    {group.inviteUrl && (
                      <a
                        href={group.inviteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-[var(--accent)] hover:underline"
                      >
                        Invite Link
                      </a>
                    )}
                  </>
                )
              }
            />
          );
        })}
      </section>

      <p className="mt-8 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)] px-5 py-4 text-center text-sm text-[var(--text-secondary)]">
        Exploring more groups? More subject-specific and regional chapters can be unlocked after
        joining the main community.
      </p>
    </div>
  );
}
