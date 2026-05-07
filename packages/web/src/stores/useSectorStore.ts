import { create } from 'zustand';
import type { SectorSelection } from '@sectoria/shared';

interface SectorStoreState {
  selection: SectorSelection | null;
  searchQuery: string;
  setSelection: (selection: SectorSelection | null) => void;
  setSearchQuery: (query: string) => void;
  clearSelection: () => void;
}

export const useSectorStore = create<SectorStoreState>((set) => ({
  selection: null,
  searchQuery: '',

  setSelection: (selection) => set({ selection }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  clearSelection: () => set({ selection: null }),
}));
