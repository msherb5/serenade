import { create } from 'zustand'
import type { ShowFilters } from '@serenade/shared'

interface FilterStore {
  filters: ShowFilters
  setFilters: (filters: Partial<ShowFilters>) => void
  resetFilters: () => void
}

export const useFilterStore = create<FilterStore>((set) => ({
  filters: {},
  setFilters: (next) => set((s) => ({ filters: { ...s.filters, ...next } })),
  resetFilters: () => set({ filters: {} }),
}))
