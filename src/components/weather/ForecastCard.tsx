import type { DailyForecast } from '../../types/weather';
import {
  formatTemperature,
  formatDay,
  getWeatherIconUrl,
} from '../../utils/formatting';

interface ForecastCardProps {
  forecast: DailyForecast[];
  unit?: 'celsius' | 'fahrenheit';
}

export function ForecastCard({ forecast, unit = 'celsius' }: ForecastCardProps) {
  return (
    <div className="glass-card">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        5-Day Forecast
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {forecast.map((day) => (
          <div
            key={day.dt}
            className="text-center p-3 rounded-xl bg-white/10 dark:bg-black/10 hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
          >
            <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              {formatDay(day.dt)}
            </p>
            <img
              src={getWeatherIconUrl(day.icon)}
              alt={day.description}
              className="w-12 h-12 mx-auto"
            />
            <p className="text-lg font-bold text-gray-800 dark:text-white mt-1">
              {formatTemperature(day.tempDay, unit)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
              {day.description}
            </p>
            <div className="flex justify-center gap-2 mt-2 text-xs text-gray-400 dark:text-gray-500">
              <span>H: {formatTemperature(day.tempMax, unit)}</span>
              <span>L: {formatTemperature(day.tempMin, unit)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}