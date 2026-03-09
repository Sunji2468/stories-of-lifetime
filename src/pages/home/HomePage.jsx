import React from 'react';
import { Timeline } from '@/components/timeline/Timeline';
import NewCardDialog from './NewCardDialog';
import { useStories } from '@/context/useStories';
import { StreakBanner } from '@/components/achievements/StreakBanner';
import { BadgesPanel } from '@/components/achievements/BadgesPanel';
import { BadgeToast } from '@/components/achievements/BadgeToast';

export function HomePage() {
  const {
    isDialogOpen,
    setIsDialogOpen,
    images,
    formData,
    setFormData,
    addCard,
    streaks,
    streakReminder,
    earnedBadges,
    upcomingBadge,
    newBadge,
    totalCards,
  } = useStories();

  return (
    <>
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-['Space_Grotesk'] text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.9]">
            YOUR LIFE,<br />YOUR MEMORIES
          </h1>
          <p className="text-foreground mt-6 text-lg max-w-2xl mx-auto leading-relaxed">
            Don't just live it. <span className="font-bold text-primary">REMEMBER IT</span>
          </p>
        </div>
      </section>

      {/* Achievement Streaks & Badges — only when user has at least 1 card */}
      {totalCards > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-4">
          <div className="max-w-3xl mx-auto space-y-6">
            <StreakBanner streaks={streaks} reminder={streakReminder} />
            <BadgesPanel earned={earnedBadges} upcoming={upcomingBadge} />
          </div>
        </section>
      )}

      {/* Timeline Section */}
      <Timeline />

      {/* Dialog */}
      <NewCardDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        images={images}
        formData={formData}
        setFormData={setFormData}
        onSubmit={addCard}
      />

      {/* New badge toast */}
      <BadgeToast badge={newBadge} />
    </>
  );
}
