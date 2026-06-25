import { useEffect } from 'react';
import { useSearchStore } from '../store/searchStore';
import { useWeatherQuery } from '../hooks/useWeatherQuery';
import { useGeolocation } from '../hooks/useGeolocation';
import { CurrentWeatherCard } from '../components/weather/CurrentWeatherCard';
import { ForecastCard } from '../components/weather/ForecastCard';
import { HourlyForecast } from '../components/weather/HourlyForecast';
import { AirQualityCard } from '../components/weather/AirQualityCard';
import { SunriseSunset } from '../components/weather/SunriseSunset';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import {
  CurrentWeatherSkeleton,
  ForecastSkeleton,
  HourlySkeleton,
} from '../components/ui/LoadingSkeleton';

export function Dashboard() {
  const { selectedCity } = useSearchStore();
  const { coordinates, requestLocation, loading: geoLoading } = useGeolocation();

  // Request geolocation on mount
  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  // Determine coordinates to use
  const coords = selectedCity
    ? { lat: selectedCity.lat, lon: selectedCity.lon }
    : coordinates;

  const { data, isLoading, isError, error, refetch } = useWeatherQuery(coords);

  // Empty state — no location yet
  if (!coords && !geoLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="text-6xl mb-6">🌤️</div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
          Welcome to Weather Dashboard
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mb-6">
          Search for a city above or allow location access to see your local weather forecast.
        </p>
        <button
          onClick={requestLocation}
          className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-medium transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Enable Location
        </button>
      </div>
    );
  }

  // Loading state
  if (isLoading || geoLoading) {
    return (
      <div className="space-y-6">
        <CurrentWeatherSkeleton />
        <HourlySkeleton />
        <ForecastSkeleton />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card animate-pulse">
            <div className="skeleton h-5 w-32 mb-4" />
            <div className="skeleton h-8 w-16 mb-2" />
            <div className="grid grid-cols-3 gap-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton h-12 w-full" />
              ))}
            </div>
          </div>
          <div className="glass-card animate-pulse">
            <div className="skeleton h-5 w-32 mb-4" />
            <div className="flex justify-around">
              <div className="skeleton h-16 w-20" />
              <div className="skeleton h-16 w-px" />
              <div className="skeleton h-16 w-20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <ErrorMessage
        message={error?.message || 'Failed to fetch weather data'}
        onRetry={refetch}
      />
    );
  }

  // Success state
  if (!data) {
    return (
      <ErrorMessage
        message="No weather data available"
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Current Weather */}
      <CurrentWeatherCard weather={data.current} />

      {/* Hourly Forecast */}
      <HourlyForecast hourly={data.hourly} />

      {/* 5-Day Forecast */}
      <ForecastCard forecast={data.daily} />

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Air Quality */}
        {data.airQuality && <AirQualityCard airQuality={data.airQuality} />}

        {/* Sunrise & Sunset */}
        <SunriseSunset
          sunrise={data.current.sunrise}
          sunset={data.current.sunset}
        />
      </div>
    </div>
  );
}