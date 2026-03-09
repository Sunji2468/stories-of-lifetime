import React from 'react';
import { Input } from '@/components/ui/input';
import { SearchIcon, XIcon, SlidersHorizontalIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStories } from '@/context/useStories';

const filterOptions = [
  { value: "all", label: "All" },
  { value: "title", label: "Title" },
  { value: "date", label: "Date" },
  { value: "location", label: "Location" },
];

export function SearchFilter() {
  const { searchQuery, setSearchQuery, filterType, setFilterType, cards, totalCards } = useStories();

  const placeholders = {
    all: "Search by title, date, location, or description...",
    title: "Search by title...",
    date: "Search by date (e.g. January, 2025)...",
    location: "Search by location...",
  };

  return (
    <div className="w-full space-y-3">
      {/* Search input row */}
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder={placeholders[filterType]}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-9"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <XIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filter pills + result count */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5">
          <SlidersHorizontalIcon className="h-4 w-4 text-muted-foreground mr-1" />
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setFilterType(option.value)}
              className={`px-3 py-1 rounded-none text-xs font-bold uppercase border-2 border-foreground transition-all ${
                filterType === option.value
                  ? "bg-primary text-foreground shadow-[2px_2px_0px_0px_rgba(18,18,18,1)]"
                  : "bg-background text-foreground hover:bg-secondary"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {searchQuery && (
          <p className="text-xs text-muted-foreground">
            {cards.length} of {totalCards} {totalCards === 1 ? 'story' : 'stories'} found
          </p>
        )}
      </div>
    </div>
  );
}
