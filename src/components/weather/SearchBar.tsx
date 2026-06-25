import { useState, useEffect, useRef } from 'react';
import { useCitySearch } from '../../hooks/useWeatherQuery';
import { useSearchStore } from '../../store/searchStore';
import type { City } from '../../types/weather';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const { data: cities, isLoading } = useCitySearch(debouncedQuery);
  const { addSearch, recentSearches } = useSearchStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        resultsRef.current &&
        !resultsRef.current.contains(e.target as Node) &&
        !inputRef.current?.contains(e.target as Node)
      ) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectCity = (city: City) => {
    addSearch(city);
    setQuery('');
    setShowResults(false);
    inputRef.current?.blur();
  };

  const showRecent = query.length === 0 && showResults && recentSearches.length > 0;
  const showCityResults = query.length >= 2 && showResults && cities && cities.length > 0;
  const showNoResults = query.length >= 2 && showResults && cities && cities.length === 0 && !isLoading;

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowResults(true);
          }}
          onFocus={() => setShowResults(true)}
          placeholder="Search city..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/30 dark:border-white/10 text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50 text-sm transition-all"
        />
      </div>

      {showResults && (
        <div
          ref={resultsRef}
          className="absolute top-full mt-2 left-0 right-0 rounded-xl bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
        >
          {/* Recent Searches */}
          {showRecent && (
            <div>
              <div className="px-3 py-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Recent Searches
              </div>
              {recentSearches.map((city) => (
                <button
                  key={`${city.name}-${city.country}`}
                  onClick={() => handleSelectCity(city)}
                  className="w-full px-4 py-2.5 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                >
                  <span className="text-gray-400">🕐</span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {city.name}
                  </span>
                  <span className="text-xs text-gray-400">
                    {city.country}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Search Results */}
          {showCityResults && (
            <div>
              <div className="px-3 py-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Cities
              </div>
              {cities.map((city) => (
                <button
                  key={`${city.lat}-${city.lon}`}
                  onClick={() => handleSelectCity(city)}
                  className="w-full px-4 py-2.5 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                >
                  <span className="text-gray-400">📍</span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {city.name}
                  </span>
                  <span className="text-xs text-gray-400">
                    {city.state ? `${city.state}, ` : ''}{city.country}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Loading */}
          {isLoading && (
            <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400 text-center">
              Searching...
            </div>
          )}

          {/* No Results */}
          {showNoResults && (
            <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400 text-center">
              No cities found
            </div>
          )}

          {/* Empty state when no recent searches and no query */}
          {query.length === 0 && recentSearches.length === 0 && (
            <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400 text-center">
              Type at least 2 characters to search
            </div>
          )}
        </div>
      )}
    </div>
  );
}