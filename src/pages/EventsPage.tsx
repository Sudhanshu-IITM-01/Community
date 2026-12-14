import { Bell, Calendar, Check, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

export function EventsPage() {
  const { events, reminderEventIds, toggleEventReminder } = useApp();

  return (
    <div>
      <PageHeader
        title="Events"
        subtitle="Workshops, seminars, and weekend study sprints hosted by students."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => {
          const isSet = reminderEventIds.includes(event.id);
          return (
            <Card
              key={event.id}
              badge={event.deadline}
              badgeVariant="warning"
              title={event.title}
              description={event.description}
              actions={
                <Button
                  variant={isSet ? 'subtle' : 'primary'}
                  size="sm"
                  onClick={() => toggleEventReminder(event.id)}
                >
                  {isSet ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Reminder Set
                    </>
                  ) : (
                    <>
                      <Bell className="h-3.5 w-3.5" />
                      Set Reminder
                    </>
                  )}
                </Button>
              }
            >
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {event.dateTime}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {event.mode}
                </span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
