import React from "react";
import { SparklesIcon, HandIcon, TrophyIcon, BookOpenIcon, CrownIcon, FlameIcon, ZapIcon, CalendarCheckIcon, ClapperboardIcon, UsersIcon } from "lucide-react";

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

export function BadgeToast({ badge }) {
  if (!badge) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-6 fade-in duration-500">
      <div
        className={`flex items-center gap-3 px-5 py-3 rounded-none border-3 border-foreground shadow-[4px_4px_0px_0px_rgba(18,18,18,1)] ${badge.color}`}
      >
        <BadgeIcon name={badge.icon} className="h-8 w-8" />
        <div>
          <p className="text-xs font-bold uppercase tracking-wide opacity-70">
            Badge Unlocked!
          </p>
          <p className="text-sm font-black leading-tight">{badge.name}</p>
        </div>
      </div>
    </div>
  );
}
