import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDownIcon, ChevronUpIcon, LockIcon, SparklesIcon, HandIcon, TrophyIcon, BookOpenIcon, CrownIcon, FlameIcon, ZapIcon, CalendarCheckIcon, ClapperboardIcon, UsersIcon } from "lucide-react";

const ICON_MAP = {
  sparkles: SparklesIcon,
  hand: HandIcon,
  trophy: TrophyIcon,
  "book-open": BookOpenIcon,
  crown: CrownIcon,
  flame: FlameIcon,
  zap: ZapIcon,
  "calendar-check": CalendarCheckIcon,
  clapperboard: ClapperboardIcon,
  users: UsersIcon,
};

function BadgeIcon({ name, className }) {
  const Icon = ICON_MAP[name] || SparklesIcon;
  return <Icon className={className} />;
}

export function BadgesPanel({ earned, upcoming }) {
  const [expanded, setExpanded] = useState(false);

  if (earned.length === 0 && !upcoming) return null;

  const visibleBadges = expanded ? earned : earned.slice(0, 4);

  return (
    <div className="space-y-3">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wide text-muted-foreground">
          Badges Earned ({earned.length})
        </h3>
        {earned.length > 4 && (
          <button
            onClick={() => setExpanded((e) => !e)}
            className="flex items-center gap-1 text-xs text-primary font-semibold hover:underline"
          >
            {expanded ? (
              <>
                Show less <ChevronUpIcon className="h-3 w-3" />
              </>
            ) : (
              <>
                Show all <ChevronDownIcon className="h-3 w-3" />
              </>
            )}
          </button>
        )}
      </div>

      {/* Badges grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {visibleBadges.map((badge) => (
          <BadgeCard key={badge.id} badge={badge} />
        ))}

        {/* Next goal teaser */}
        {upcoming && (
          <Card className="border-2 border-dashed border-muted-foreground/30 opacity-60 hover:opacity-80 transition-opacity">
            <CardContent className="py-4 px-3 flex flex-col items-center gap-2 text-center">
              <div className="w-10 h-10 rounded-none border-2 border-muted-foreground/30 flex items-center justify-center bg-muted text-lg">
                <LockIcon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs font-bold leading-tight text-muted-foreground">
                  Next: {upcoming.name}
                </p>
                <p className="text-[10px] text-muted-foreground/70 mt-0.5 leading-tight">
                  {upcoming.description}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function BadgeCard({ badge }) {
  return (
    <Card
      className={`border-3 ${badge.color} shadow-[2px_2px_0px_0px_rgba(18,18,18,0.15)] hover:shadow-[4px_4px_0px_0px_rgba(18,18,18,0.2)] hover:-translate-y-0.5 transition-all`}
    >
      <CardContent className="py-4 px-3 flex flex-col items-center gap-2 text-center">
        <BadgeIcon name={badge.icon} className="h-8 w-8" />
        <div>
          <p className="text-xs font-bold leading-tight">{badge.name}</p>
          <p className="text-[10px] opacity-70 mt-0.5 leading-tight">
            {badge.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
