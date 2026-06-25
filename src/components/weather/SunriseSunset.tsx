import { formatTime } from '../../utils/formatting';

interface SunriseSunsetProps {
  sunrise: number;
  sunset: number;
  timezone?: string;
}

export function SunriseSunset({
  sunrise,
  sunset,
  timezone,
}: SunriseSunsetProps) {
  return (
    <div className="glass-card">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Sunrise & Sunset
      </h3>
      <div className="flex items-center justify-around">
        <div className="text-center">
          <div className="text-3xl mb-2">🌅</div>
          <p className="text-sm font-semibold text-gray-800 dark:text-white">
            {formatTime(sunrise, timezone)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Sunrise</p>
        </div>
        <div className="h-16 w-px bg-gray-300 dark:bg-gray-600" />
        <div className="text-center">
          <div className="text-3xl mb-2">🌇</div>
          <p className="text-sm font-semibold text-gray-800 dark:text-white">
            {formatTime(sunset, timezone)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Sunset</p>
        </div>
      </div>
    </div>
  );
}