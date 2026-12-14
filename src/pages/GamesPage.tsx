import React, { useEffect, useRef, useState } from 'react';
import { Gamepad2, Lock, Send, Sparkles, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SEED_GAME_ROOMS } from '../data/seedData';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export function GamesPage() {
  const { lobbyMessages, sendLobbyMessage, showToast } = useApp();
  const [chatInput, setChatInput] = useState('');
  const [inviteOpenFor, setInviteOpenFor] = useState<string | null>(null);
  const [inviteCode, setInviteCode] = useState('');
  const [joinedRoomId, setJoinedRoomId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lobbyMessages]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendLobbyMessage(chatInput);
    setChatInput('');
  };

  const handleInviteSubmit = (e: React.FormEvent, roomId: string, roomName: string) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;
    setJoinedRoomId(roomId);
    setInviteOpenFor(null);
    setInviteCode('');
    showToast(`Joined ${roomName} with invite code!`);
  };

  return (
    <div className="space-y-8">
      {/* Full-width red/orange Chill & Connect Lobby Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-rose-600 via-orange-600 to-amber-600 p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-xs">
              <Gamepad2 className="h-3.5 w-3.5" />
              Study Break Zone
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Chill &amp; Connect Lobby
            </h1>
            <p className="mt-1.5 text-sm text-orange-50/95 sm:text-base">
              Take a quick study break in public or invite-only student rooms.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-2xl bg-black/25 px-4 py-2.5 text-sm font-bold backdrop-blur-xs sm:self-center">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
            <span>34 Students Online</span>
          </div>
        </div>
      </section>

      {/* Main layout: Game Rooms Grid + Lobby Chat Side Panel */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {SEED_GAME_ROOMS.map((room) => {
            const isUnavailable = room.type === 'Unavailable';
            const isJoined = joinedRoomId === room.id;

            return (
              <Card
                key={room.id}
                badge={room.type}
                badgeVariant={room.typeVariant}
                title={room.name}
                disabled={isUnavailable}
                actions={
                  isUnavailable ? (
                    <Button disabled variant="subtle" size="sm">
                      <Lock className="h-3.5 w-3.5" />
                      Unavailable
                    </Button>
                  ) : room.type === 'Invite-Only' ? (
                    <Button
                      variant={isJoined ? 'subtle' : 'primary'}
                      size="sm"
                      onClick={() =>
                        setInviteOpenFor((prev) => (prev === room.id ? null : room.id))
                      }
                    >
                      {isJoined ? 'Joined Room' : room.actionLabel}
                    </Button>
                  ) : (
                    <Button
                      variant={isJoined ? 'subtle' : 'primary'}
                      size="sm"
                      onClick={() => {
                        setJoinedRoomId(room.id);
                        showToast(`Joined ${room.name} lobby!`);
                      }}
                    >
                      {isJoined ? 'In Room ✓' : room.actionLabel}
                    </Button>
                  )
                }
              >
                {isUnavailable ? (
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{room.statusNote}</p>
                ) : (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                    <Users className="h-3.5 w-3.5 text-[var(--accent)]" />
                    Players: {room.players + (isJoined ? 1 : 0)}/{room.maxPlayers} · Watchers:{' '}
                    {room.watchers}
                  </p>
                )}

                {inviteOpenFor === room.id && (
                  <form
                    onSubmit={(e) => handleInviteSubmit(e, room.id, room.name)}
                    className="mt-4 flex gap-2"
                  >
                    <input
                      type="text"
                      value={inviteCode}
                      onChange={(e) => setInviteCode(e.target.value)}
                      placeholder="Enter room code (e.g. BS-2048)"
                      className="flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    <Button type="submit" size="sm" variant="primary">
                      Join
                    </Button>
                  </form>
                )}
              </Card>
            );
          })}
        </section>

        {/* Lobby Chat Side Panel */}
        <aside className="flex h-[420px] flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)] lg:col-span-4">
          <div className="mb-3 flex items-center justify-between border-b border-[var(--border-color)] pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="text-base font-bold text-[var(--text-primary)]">Lobby Chat</h2>
            </div>
            <Badge variant="danger">Live Preview</Badge>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto pr-1 custom-scroll">
            {lobbyMessages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3"
              >
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-[var(--accent)]">{msg.sender}</span>
                  <span className="text-[var(--text-muted)]">{msg.time}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                  {msg.text}
                </p>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendChat} className="mt-3 flex gap-2 pt-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Say hi to the lobby..."
              className="flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            <Button type="submit" size="sm" variant="primary">
              <Send className="h-3.5 w-3.5" />
              Send
            </Button>
          </form>
        </aside>
      </div>
    </div>
  );
}
