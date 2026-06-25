import { useQuery } from '@tanstack/react-query';
import { getWeatherByCoords, searchCities } from '../services/weatherApi';
import type { Coordinates } from '../types/weather';

export function useWeatherQuery(coords: Coordinates | null) {
  return useQuery({
    queryKey: ['weather', coords?.lat, coords?.lon],
    queryFn: () => getWeatherByCoords(coords!),
    enabled: !!coords,
    staleTime: 5 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false,
  });
}

export function useCitySearch(query: string) {
  return useQuery({
    queryKey: ['citySearch', query],
    queryFn: () => searchCities(query),
    enabled: query.length >= 2,
    staleTime: 60 * 1000,
    retry: 1,
  });
}