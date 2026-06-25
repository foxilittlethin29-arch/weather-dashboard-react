import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { City } from '../types/weather';

interface SearchState {
  recentSearches: City[];
  selectedCity: City | null;
  addSearch: (city: City) => void;
  removeSearch: (cityName: string) => void;
  clearSearches: () => void;
  setSelectedCity: (city: City | null) => void;
}

const MAX_RECENT = 8;

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      recentSearches: [],
      selectedCity: null,
      addSearch: (city: City) =>
        set((state) => {
          const filtered = state.recentSearches.filter(
            (c) => c.name !== city.name || c.country !== city.country
          );
          return {
            recentSearches: [city, ...filtered].slice(0, MAX_RECENT),
            selectedCity: city,
          };
        }),
      removeSearch: (cityName: string) =>
        set((state) => ({
          recentSearches: state.recentSearches.filter(
            (c) => c.name !== cityName
          ),
        })),
      clearSearches: () => set({ recentSearches: [] }),
      setSelectedCity: (city: City | null) => set({ selectedCity: city }),
    }),
    {
      name: 'weather-searches',
      partialize: (state) => ({ recentSearches: state.recentSearches }),
    }
  )
);