import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CalendarIcon, MapPinIcon, PlusIcon, TrashIcon, SparklesIcon, SearchXIcon, UsersIcon, ShareIcon, MessageCircleIcon, Volume2Icon, StarIcon } from 'lucide-react';
import { AudioPlayer } from '@/components/voice/AudioPlayer';
import { VideoPlayer } from '@/components/video/VideoPlayer';
import { useStories } from '@/context/useStories';
import { SearchFilter } from '@/components/search/SearchFilter';
import { PerspectivesDialog } from '@/components/perspectives/PerspectivesDialog';

export function Timeline() {
  const { cards, totalCards, deleteCard, setIsDialogOpen, searchQuery, setSearchQuery } = useStories();
  const [perspectiveCard, setPerspectiveCard] = useState(null);

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Get year from date
  const getYear = (dateString) => new Date(dateString).getFullYear();

  if (totalCards === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="max-w-md mx-auto text-center py-12">
          <CardContent className="pt-6">
            <div className="w-16 h-16 rounded-none bg-secondary border-3 border-foreground mx-auto mb-4 flex items-center justify-center">
              <StarIcon className="h-8 w-8 text-foreground -rotate-[30deg] translate-x-0.5 translate-y-0.5" />
            </div>
            <h3 className="text-lg font-bold mb-2">No stories yet</h3>
            <p className="text-muted-foreground mb-4">
              Start capturing your milestones by adding your first story.
            </p>
            <Button onClick={() => setIsDialogOpen(true)} variant="outline">
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Your First Story
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="relative max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Your Journey</h2>
          <p className="text-muted-foreground">
            {totalCards} {totalCards === 1 ? 'memory' : 'memories'} captured
          </p>
        </div>

        {/* Search & Filter */}
        <div className="max-w-xl mx-auto mb-12">
          <SearchFilter />
        </div>

        {/* No search results */}
        {cards.length === 0 && searchQuery && (
          <Card className="max-w-md mx-auto text-center py-12 mb-12">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-secondary border-3 border-foreground mx-auto mb-4 flex items-center justify-center">
                <SearchXIcon className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="text-lg font-bold mb-2">No stories found</h3>
              <p className="text-muted-foreground mb-4">
                No stories match "{searchQuery}". Try a different search term.
              </p>
              <Button onClick={() => setSearchQuery("")} variant="outline">
                Clear Search
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Timeline container */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5">
            <div className="absolute inset-0 bg-foreground" />
          </div>

          {cards.map((card, index) => {
            const isEven = index % 2 === 0;
            const showYearBadge = index === 0 || getYear(cards[index - 1]?.date) !== getYear(card.date);

            return (
              <div key={card.id} className="relative">
                {/* Year separator */}
                {showYearBadge && (
                  <div className="flex items-center justify-center mb-8">
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20">
                      <div className="bg-secondary text-foreground px-4 py-1.5 rounded-none border-3 border-foreground text-sm font-bold shadow-[3px_3px_0px_0px_rgba(18,18,18,1)]">
                        {getYear(card.date)}
                      </div>
                    </div>
                    <div className="h-8" />
                  </div>
                )}

                {/* Timeline item */}
                <div className={`relative flex items-stretch mb-8 md:mb-12 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-8 z-10">
                    <div className="relative">
                      <div className="w-4 h-4 bg-primary border-3 border-foreground" />
                    </div>
                  </div>

                  {/* Connector line to card */}
                  <div className={`hidden md:block absolute top-10 h-0.5 bg-foreground w-8 ${
                    isEven ? 'left-1/2 ml-2' : 'right-1/2 mr-2'
                  }`} />

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card */}
                  <div className={`ml-14 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                    <Card className="overflow-hidden group hover:shadow-[6px_6px_0px_0px_rgba(18,18,18,1)] transition-all duration-300 hover:-translate-y-1">
                      {/* Image with border bottom */}
                      <div className="relative h-52 overflow-hidden border-b-3 border-foreground">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                        
                        {/* Delete button */}
                        <Button
                          variant="destructive"
                          size="icon-sm"
                          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200"
                          onClick={() => deleteCard(card.id)}
                        >
                          <TrashIcon className="h-4 w-4" />
                        </Button>

                        {/* Date badge */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                          <div className="flex items-center gap-2 text-white">
                            <CalendarIcon className="h-3.5 w-3.5" />
                            <span className="text-sm font-bold">{formatDate(card.date)}</span>
                          </div>
                          {card.location && (
                            <div className="flex items-center gap-1.5 text-white text-xs font-bold bg-accent/80 px-2 py-1 rounded-none border border-foreground">
                              <MapPinIcon className="h-3 w-3" />
                              <span className="max-w-25 truncate">{card.location}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <CardContent className="p-5">
                        <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
                          {card.title}
                        </h3>
                        
                        {card.description && (
                          <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                            {card.description}
                          </p>
                        )}

                        {/* Audio playback */}
                        {card.audioClip && (
                          <AudioPlayer src={card.audioClip} />
                        )}

                        {/* Video playback */}
                        {card.videoClip && (
                          <VideoPlayer src={card.videoClip} />
                        )}

                        {/* Card footer with index */}
                        <div className="flex items-center justify-between mt-4 pt-3 border-t-3 border-foreground">
                          <span className="text-xs text-muted-foreground">
                            Memory #{index + 1}
                          </span>
                          <div className="flex items-center gap-2">
                            {/* Perspectives button */}
                            <button
                              onClick={() => setPerspectiveCard(card)}
                              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                              title="View perspectives"
                            >
                              <UsersIcon className="h-3 w-3" />
                              <span>
                                {(card.perspectives || []).length || "Add"}
                              </span>
                            </button>
                            <div className="w-px h-3 bg-foreground" />
                            <div className="flex items-center gap-1">
                              <SparklesIcon className="h-3 w-3 text-accent" />
                              <span className="text-xs text-foreground font-bold">Milestone</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Timeline end marker */}
          <div className="flex justify-center">
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 bottom-0">
              <div className="w-6 h-6 bg-accent border-3 border-foreground flex items-center justify-center">
                <SparklesIcon className="h-3 w-3 text-foreground" />
              </div>
            </div>
          </div>
        </div>

        {/* Add more prompt */}
        <div className="text-center mt-16 pt-8 border-t-3 border-dashed border-foreground">
          <p className="text-muted-foreground mb-4">Continue building your story...</p>
          <Button onClick={() => setIsDialogOpen(true)} variant="outline" size="lg">
            <PlusIcon className="h-4 w-4 mr-2" />
            Add Another Memory
          </Button>
        </div>
      </div>

      {/* Perspectives Dialog */}
      <PerspectivesDialog
        isOpen={!!perspectiveCard}
        onClose={() => setPerspectiveCard(null)}
        card={perspectiveCard}
      />
    </div>
  );
}
