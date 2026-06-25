import type { HourlyForecast as HourlyForecastType } from '../../types/weather';
import {
  formatTemperature,
  formatHour,
  getWeatherIconUrl,
} from '../../utils/formatting';
import { useRef } from 'react';

interface HourlyForecastProps {
  hourly: HourlyForecastType[];
  unit?: 'celsius' | 'fahrenheit';
}

export function HourlyForecast({
  hourly,
  unit = 'celsius',
}: HourlyForecastProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="glass-card">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Hourly Forecast
      </h3>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent"
        style={{ scrollbarWidth: 'thin' }}
      >
        {hourly.slice(0, 24).map((hour) => (
          <div
            key={hour.dt}
            className="flex-shrink-0 text-center p-3 rounded-xl bg-white/10 dark:bg-black/10 min-w-[80px] hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
          >
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
              {formatHour(hour.dt)}
            </p>
            <img
              src={getWeatherIconUrl(hour.icon)}
              alt={hour.description}
              className="w-10 h-10 mx-auto"
            />
            <p className="text-sm font-bold text-gray-800 dark:text-white mt-1">
              {formatTemperature(hour.temp, unit)}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              {Math.round(hour.pop * 100)}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}