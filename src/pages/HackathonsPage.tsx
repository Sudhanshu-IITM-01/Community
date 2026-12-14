import React, { useState } from 'react';
import { Lock, Mail, RotateCcw, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

export function HackathonsPage() {
  const { teams, requestTeamSeat, closeTeam, reopenDemoTeam } = useApp();
  const [roleInputs, setRoleInputs] = useState<Record<string, string>>({});
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleRequestSeat = (e: React.FormEvent, teamId: string) => {
    e.preventDefault();
    const role = roleInputs[teamId] || '';
    const res = requestTeamSeat(teamId, role);
    if (!res.ok) {
      setFormErrors((prev) => ({ ...prev, [teamId]: res.message }));
      return;
    }
    setFormErrors((prev) => ({ ...prev, [teamId]: '' }));
    setRoleInputs((prev) => ({ ...prev, [teamId]: '' }));
  };

  return (
    <div>
      <PageHeader
        title="Hackathons"
        subtitle="Find teammates, review problem statements, and apply to open squads."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {teams.map((team) => {
          const isClosed = team.isClosed || team.seatsLeft <= 0;

          return (
            <Card
              key={team.id}
              badge={
                isClosed
                  ? 'Team Closed'
                  : `${team.seatsLeft} ${team.seatsLeft === 1 ? 'Seat' : 'Seats'} Left`
              }
              badgeVariant={isClosed ? 'neutral' : 'success'}
              badgeRight={
                isClosed && team.id === 'team-neuralspark' ? (
                  <button
                    type="button"
                    onClick={() => reopenDemoTeam(team.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset Demo Team
                  </button>
                ) : null
              }
              title={team.name}
              disabled={isClosed}
            >
              <div className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                <p>
                  <span className="font-semibold text-[var(--text-primary)]">Problem: </span>
                  {team.problem}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Leader: <span className="font-medium">{team.leaderEmail}</span>
                </p>
              </div>

              {isClosed ? (
                <div className="mt-5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-muted)] p-4 text-xs text-[var(--text-muted)]">
                  <div className="flex items-center gap-2 font-semibold text-[var(--text-secondary)]">
                    <Lock className="h-3.5 w-3.5" />
                    Applications Closed
                  </div>
                  <p className="mt-1">
                    {team.closedMessage ||
                      'This team has reached full capacity and is no longer accepting applications.'}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => handleRequestSeat(e, team.id)}
                  className="mt-5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4"
                >
                  <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Quick Join Form
                  </p>
                  <input
                    type="text"
                    value={roleInputs[team.id] || ''}
                    onChange={(e) =>
                      setRoleInputs((prev) => ({ ...prev, [team.id]: e.target.value }))
                    }
                    placeholder="Your Role (e.g., Frontend / ML)"
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {formErrors[team.id] && (
                    <p className="mt-1.5 text-xs font-medium text-rose-500">
                      {formErrors[team.id]}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Button type="submit" size="sm" variant="primary">
                      <UserPlus className="h-3.5 w-3.5" />
                      Request Seat
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => closeTeam(team.id)}
                    >
                      Close team
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
