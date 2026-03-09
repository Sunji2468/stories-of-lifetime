import { useContext } from 'react';
import { StoriesContext } from './stories-context';

export function useStories() {
  const context = useContext(StoriesContext);
  if (!context) {
    throw new Error('useStories must be used within a StoriesProvider');
  }
  return context;
}
