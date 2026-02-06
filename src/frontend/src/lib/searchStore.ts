import { create } from 'zustand';

interface SearchState {
  searchQuery: string;
  selectedGame: string;
  setSearchQuery: (query: string) => void;
  setSelectedGame: (game: string) => void;
  clearFilters: () => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  searchQuery: '',
  selectedGame: 'all',
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedGame: (game) => set({ selectedGame: game }),
  clearFilters: () => set({ searchQuery: '', selectedGame: 'all' }),
}));
