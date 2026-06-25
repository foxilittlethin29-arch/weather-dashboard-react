import type { CurrentWeather } from '../../types/weather';
import {
  formatTemperature,
  formatWindSpeed,
  formatVisibility,
  formatPressure,
  formatHumidity,
  getWindDirection,
  getUvIndexLabel,
  getUvIndexColor,
  getWeatherIconUrl,
} from '../../utils/formatting';

interface CurrentWeatherCardProps {
  weather: CurrentWeather;
  unit?: 'celsius' | 'fahrenheit';
}

export function CurrentWeatherCard({
  weather,
  unit = 'celsius',
}: CurrentWeatherCardProps) {
  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            {weather.name}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
            {weather.description}
          </p>
        </div>
        <img
          src={getWeatherIconUrl(weather.icon)}
          alt={weather.description}
          className="w-20 h-20"
        />
      </div>

      <div className="mb-6">
        <div className="text-5xl font-bold text-gray-800 dark:text-white">
          {formatTemperature(weather.temp, unit)}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Feels like {formatTemperature(weather.feelsLike, unit)}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatItem label="Humidity" value={formatHumidity(weather.humidity)} />
        <StatItem label="Wind" value={`${formatWindSpeed(weather.windSpeed)} ${getWindDirection(weather.windDeg)}`} />
        <StatItem label="Pressure" value={formatPressure(weather.pressure)} />
        <StatItem label="Visibility" value={formatVisibility(weather.visibility)} />
        <StatItem
          label="UV Index"
          value={`${weather.uvi}`}
          valueColor={getUvIndexColor(weather.uvi)}
          subValue={getUvIndexLabel(weather.uvi)}
        />
        <StatItem label="Clouds" value={`${weather.clouds}%`} />
      </div>
    </div>
  );
}

interface StatItemProps {
  label: string;
  value: string;
  valueColor?: string;
  subValue?: string;
}

function StatItem({ label, value, valueColor, subValue }: StatItemProps) {
  return (
    <div className="bg-white/10 dark:bg-black/10 rounded-xl p-3">
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{label}</p>
      <p className={`text-sm font-semibold text-gray-800 dark:text-white ${valueColor || ''}`}>
        {value}
      </p>
      {subValue && (
        <p className={`text-xs mt-0.5 ${valueColor || 'text-gray-400'}`}>
          {subValue}
        </p>
      )}
    </div>
  );
}