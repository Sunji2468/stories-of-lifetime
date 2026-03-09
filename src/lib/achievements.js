/**
 * Achievement Streaks & Milestone Badges logic.
 *
 * Streaks are calculated from the *creation timestamps* (card.id is Date.now()).
 * Badges are derived from total card count and date span.
 */

// ── helpers ──────────────────────────────────────────────────────────

/** Strip time part, return YYYY-MM-DD string in local tz */
function toDateKey(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Difference in calendar days between two Date-key strings */
function dayDiff(a, b) {
  return Math.round(
    (new Date(a).getTime() - new Date(b).getTime()) / 86_400_000
  );
}

/** Get ISO week number (Mon = start) for a Date */
function getISOWeek(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const jan4 = new Date(d.getFullYear(), 0, 4);
  return (
    1 +
    Math.round(
      ((d.getTime() - jan4.getTime()) / 86_400_000 -
        3 +
        ((jan4.getDay() + 6) % 7)) /
        7
    )
  );
}

function getWeekKey(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-W${String(getISOWeek(d)).padStart(2, "0")}`;
}

// ── Streak calculation ───────────────────────────────────────────────

/**
 * Returns { currentDaily, bestDaily, currentWeekly, bestWeekly }
 * @param {Array} cards – cards array (each has numeric `id` = creation ts)
 */
export function computeStreaks(cards) {
  if (cards.length === 0) {
    return { currentDaily: 0, bestDaily: 0, currentWeekly: 0, bestWeekly: 0 };
  }

  // unique calendar days when a card was created (sorted desc)
  const daySet = [...new Set(cards.map((c) => toDateKey(c.id)))].sort().reverse();
  const today = toDateKey(Date.now());

  // daily streak
  let currentDaily = 0;
  let bestDaily = 0;
  let streak = 0;

  for (let i = 0; i < daySet.length; i++) {
    const expected =
      i === 0 ? daySet[0] : toDateKey(new Date(daySet[0]).getTime() - i * 86_400_000);
    if (daySet[i] === expected) {
      streak++;
    } else {
      break;
    }
  }

  // Only count as "current" if the latest day is today or yesterday
  const latestDiff = dayDiff(today, daySet[0]);
  currentDaily = latestDiff <= 1 ? streak : 0;

  // best daily streak (scan all)
  streak = 1;
  bestDaily = 1;
  for (let i = 1; i < daySet.length; i++) {
    if (dayDiff(daySet[i - 1], daySet[i]) === 1) {
      streak++;
      bestDaily = Math.max(bestDaily, streak);
    } else {
      streak = 1;
    }
  }

  // weekly streak
  const weekSet = [...new Set(cards.map((c) => getWeekKey(c.id)))].sort().reverse();
  const currentWeekKey = getWeekKey(Date.now());

  let currentWeekly = 0;
  streak = 0;
  // walk backwards from most recent week
  for (let i = 0; i < weekSet.length; i++) {
    // expected week = currentWeekKey - i weeks
    const d = new Date();
    d.setDate(d.getDate() - i * 7);
    const expected = getWeekKey(d);
    if (weekSet[i] === expected) {
      streak++;
    } else {
      break;
    }
  }
  currentWeekly = weekSet[0] === currentWeekKey || weekSet[0] === getWeekKey(Date.now() - 7 * 86_400_000) ? streak : 0;

  let bestWeekly = 1;
  streak = 1;
  for (let i = 1; i < weekSet.length; i++) {
    // compare weeks — if sequential just accept increment
    const prevDate = mondayOfWeek(weekSet[i - 1]);
    const curDate = mondayOfWeek(weekSet[i]);
    if (Math.abs(dayDiff(toDateKey(prevDate), toDateKey(curDate)) - 7) <= 1) {
      streak++;
      bestWeekly = Math.max(bestWeekly, streak);
    } else {
      streak = 1;
    }
  }

  return { currentDaily, bestDaily, currentWeekly, bestWeekly };
}

function mondayOfWeek(weekKey) {
  // weekKey = "YYYY-Www"
  const [year, w] = weekKey.split("-W").map(Number);
  const jan4 = new Date(year, 0, 4);
  const dayOfWeek = jan4.getDay() || 7;
  const monday = new Date(jan4);
  monday.setDate(jan4.getDate() - dayOfWeek + 1 + (w - 1) * 7);
  return monday;
}

// ── Gentle reminder ──────────────────────────────────────────────────

/**
 * Returns a motivational nudge string or null.
 */
export function getStreakReminder(streaks) {
  const { currentDaily, bestDaily, currentWeekly } = streaks;
  if (currentDaily === 0 && bestDaily > 0)
    return "You had a streak going! Add a memory today to start a new one.";
  if (currentDaily >= 3)
    return `${currentDaily}-day streak! Keep the momentum going!`;
  if (currentDaily >= 1)
    return "Nice — you've been consistent! Add another memory to grow your streak.";
  if (currentWeekly >= 2)
    return `${currentWeekly}-week streak! You're building something amazing.`;
  return null;
}

// ── Badge definitions & evaluation ───────────────────────────────────

const BADGE_DEFS = [
  {
    id: "first_story",
    name: "First Story",
    description: "Created your very first memory",
    icon: "sparkles",
    color: "bg-yellow-100 border-yellow-400 text-yellow-800",
    check: (cards) => cards.length >= 1,
  },
  {
    id: "five_memories",
    name: "Getting Started",
    description: "Reached 5 memories",
    icon: "hand",
    color: "bg-blue-100 border-blue-400 text-blue-800",
    check: (cards) => cards.length >= 5,
  },
  {
    id: "ten_memories",
    name: "Memory Keeper",
    description: "Reached 10 memories",
    icon: "trophy",
    color: "bg-purple-100 border-purple-400 text-purple-800",
    check: (cards) => cards.length >= 10,
  },
  {
    id: "twentyfive_memories",
    name: "Story Teller",
    description: "Reached 25 memories",
    icon: "book-open",
    color: "bg-indigo-100 border-indigo-400 text-indigo-800",
    check: (cards) => cards.length >= 25,
  },
  {
    id: "fifty_memories",
    name: "Legend",
    description: "Reached 50 memories",
    icon: "crown",
    color: "bg-amber-100 border-amber-400 text-amber-800",
    check: (cards) => cards.length >= 50,
  },
  {
    id: "streak_3",
    name: "On a Roll",
    description: "Achieved a 3-day streak",
    icon: "flame",
    color: "bg-orange-100 border-orange-400 text-orange-800",
    check: (_cards, streaks) => streaks.bestDaily >= 3,
  },
  {
    id: "streak_7",
    name: "Week Warrior",
    description: "Achieved a 7-day streak",
    icon: "zap",
    color: "bg-red-100 border-red-400 text-red-800",
    check: (_cards, streaks) => streaks.bestDaily >= 7,
  },
  {
    id: "one_year",
    name: "1-Year Timeline",
    description: "Memories spanning over a year",
    icon: "calendar-check",
    color: "bg-green-100 border-green-400 text-green-800",
    check: (cards) => {
      if (cards.length < 2) return false;
      const dates = cards.map((c) => new Date(c.date).getTime());
      return Math.max(...dates) - Math.min(...dates) >= 365 * 86_400_000;
    },
  },
  {
    id: "multimedia",
    name: "Multi-Media",
    description: "Added a voice or video clip",
    icon: "clapperboard",
    color: "bg-pink-100 border-pink-400 text-pink-800",
    check: (cards) =>
      cards.some((c) => c.audioClip || c.videoClip),
  },
  {
    id: "perspectives",
    name: "Multiple Perspectives",
    description: "Got 3+ perspectives on a memory",
    icon: "users",
    color: "bg-teal-100 border-teal-400 text-teal-800",
    check: (cards) =>
      cards.some((c) => (c.perspectives || []).length >= 3),
  },
];

/**
 * Returns { earned: Badge[], upcoming: Badge | null }
 */
export function evaluateBadges(cards, streaks) {
  const earned = [];
  let upcoming = null;

  for (const badge of BADGE_DEFS) {
    if (badge.check(cards, streaks)) {
      earned.push(badge);
    } else if (!upcoming) {
      upcoming = badge; // first un-earned badge = next goal
    }
  }

  return { earned, upcoming };
}
