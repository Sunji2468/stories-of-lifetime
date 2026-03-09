import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { StoriesContext } from './stories-context';
import { computeStreaks, getStreakReminder, evaluateBadges } from '@/lib/achievements';

export function StoriesProvider({ children }) {
  const images = useMemo(() => ["/img1.png", "/img2.png", "/img3.png", "/img4.jpg"], []);
  const [cards, setCards] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all"); // "all" | "title" | "date" | "location"
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    description: "",
    location: "",
    image: images[0],
    audioClip: null,
    videoClip: null,
  });

  // Add new card
  const addCard = useCallback(() => {
    if (!formData.title || !formData.date) return;
    
    const newCard = {
      ...formData,
      id: Date.now(),
      perspectives: [],
      shareId: Math.random().toString(36).substring(2, 10),
    };
    setCards(prev => [...prev, newCard]);
    setFormData({
      title: "",
      date: "",
      description: "",
      location: "",
      image: images[0],
      audioClip: null,
      videoClip: null,
    });
    setIsDialogOpen(false);
  }, [formData, images]);

  // Delete card
  const deleteCard = useCallback((id) => {
    setCards(prev => prev.filter(card => card.id !== id));
  }, []);

  // Add a perspective to a card
  const addPerspective = useCallback((cardId, perspective) => {
    setCards(prev => prev.map(card => {
      if (card.id === cardId) {
        return {
          ...card,
          perspectives: [
            ...(card.perspectives || []),
            {
              id: Date.now(),
              name: perspective.name,
              relation: perspective.relation || "",
              text: perspective.text,
              createdAt: new Date().toISOString(),
            },
          ],
        };
      }
      return card;
    }));
  }, []);

  // Delete a perspective from a card
  const deletePerspective = useCallback((cardId, perspectiveId) => {
    setCards(prev => prev.map(card => {
      if (card.id === cardId) {
        return {
          ...card,
          perspectives: (card.perspectives || []).filter(p => p.id !== perspectiveId),
        };
      }
      return card;
    }));
  }, []);

  // Find a card by shareId
  const getCardByShareId = useCallback((shareId) => {
    return cards.find(card => card.shareId === shareId) || null;
  }, [cards]);

  // Filter and sort cards
  const sortedCards = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    
    const filtered = query
      ? cards.filter((card) => {
          switch (filterType) {
            case "title":
              return card.title.toLowerCase().includes(query);
            case "date":
              return card.date.includes(query) || 
                new Date(card.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toLowerCase().includes(query);
            case "location":
              return (card.location || "").toLowerCase().includes(query);
            default: // "all"
              return (
                card.title.toLowerCase().includes(query) ||
                card.date.includes(query) ||
                new Date(card.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toLowerCase().includes(query) ||
                (card.location || "").toLowerCase().includes(query) ||
                (card.description || "").toLowerCase().includes(query)
              );
          }
        })
      : cards;

    return [...filtered].sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [cards, searchQuery, filterType]);

  // ── Achievement streaks & badges ──────────────────────────────────
  const streaks = useMemo(() => computeStreaks(cards), [cards]);
  const streakReminder = useMemo(() => getStreakReminder(streaks), [streaks]);
  const { earned: earnedBadges, upcoming: upcomingBadge } = useMemo(
    () => evaluateBadges(cards, streaks),
    [cards, streaks]
  );

  // Track newly-earned badges so we can show a toast
  const prevBadgeCount = useRef(0);
  const [newBadge, setNewBadge] = useState(null);

  useEffect(() => {
    if (earnedBadges.length > prevBadgeCount.current && prevBadgeCount.current > 0) {
      // The latest badge is the new one
      setNewBadge(earnedBadges[earnedBadges.length - 1]);
      const timer = setTimeout(() => setNewBadge(null), 4000);
      return () => clearTimeout(timer);
    }
    prevBadgeCount.current = earnedBadges.length;
  }, [earnedBadges]);

  const value = {
    images,
    cards: sortedCards,
    totalCards: cards.length,
    isDialogOpen,
    setIsDialogOpen,
    formData,
    setFormData,
    addCard,
    deleteCard,
    addPerspective,
    deletePerspective,
    getCardByShareId,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    // Achievements
    streaks,
    streakReminder,
    earnedBadges,
    upcomingBadge,
    newBadge,
  };

  return (
    <StoriesContext.Provider value={value}>
      {children}
    </StoriesContext.Provider>
  );
}
