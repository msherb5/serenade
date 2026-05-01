import { create } from 'zustand'

interface FeedStore {
  activeIndex: number
  setActiveIndex: (index: number) => void
}

export const useFeedStore = create<FeedStore>((set) => ({
  activeIndex: 0,
  setActiveIndex: (activeIndex) => set({ activeIndex }),
}))
