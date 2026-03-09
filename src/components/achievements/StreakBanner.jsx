import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { FlameIcon, CalendarCheckIcon, TrophyIcon, ArrowUpIcon } from "lucide-react";

export function StreakBanner({ streaks, reminder }) {
  const { currentDaily, bestDaily, currentWeekly, bestWeekly } = streaks;

  // Don't render if nothing to show
  if (currentDaily === 0 && bestDaily === 0 && currentWeekly === 0) return null;

  return (
    <div className="space-y-3">
      {/* Streak stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StreakStat
          icon={<FlameIcon className="h-5 w-5 text-orange-500" />}
          value={currentDaily}
          label="Day Streak"
          accent={currentDaily >= 3}
        />
        <StreakStat
          icon={<TrophyIcon className="h-5 w-5 text-amber-500" />}
          value={bestDaily}
          label="Best Daily"
        />
        <StreakStat
          icon={<CalendarCheckIcon className="h-5 w-5 text-emerald-500" />}
          value={currentWeekly}
          label="Week Streak"
          accent={currentWeekly >= 2}
        />
        <StreakStat
          icon={<ArrowUpIcon className="h-5 w-5 text-blue-500" />}
          value={bestWeekly}
          label="Best Weekly"
        />
      </div>

      {/* Gentle reminder */}
      {reminder && (
        <Card className="border-2 border-dashed border-primary/40 bg-primary/5">
          <CardContent className="py-3 px-4 text-sm text-center text-foreground/80 font-medium">
            {reminder}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function StreakStat({ icon, value, label, accent }) {
  return (
    <Card
      className={`text-center transition-all ${
        accent
          ? "border-3 border-primary shadow-[3px_3px_0px_0px_rgba(18,18,18,1)] bg-primary/5"
          : ""
      }`}
    >
      <CardContent className="py-3 px-2 flex flex-col items-center gap-1">
        {icon}
        <span className="text-2xl font-black leading-none">{value}</span>
        <span className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">
          {label}
        </span>
      </CardContent>
    </Card>
  );
}
