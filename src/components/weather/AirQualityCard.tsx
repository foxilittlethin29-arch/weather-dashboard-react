import type { AirQuality } from '../../types/weather';
import { getAqiLabel, getAqiColor } from '../../utils/formatting';

interface AirQualityCardProps {
  airQuality: AirQuality;
}

const pollutants = [
  { key: 'co', label: 'CO', unit: 'μg/m³' },
  { key: 'no2', label: 'NO₂', unit: 'μg/m³' },
  { key: 'o3', label: 'O₃', unit: 'μg/m³' },
  { key: 'pm2_5', label: 'PM2.5', unit: 'μg/m³' },
  { key: 'pm10', label: 'PM10', unit: 'μg/m³' },
  { key: 'so2', label: 'SO₂', unit: 'μg/m³' },
] as const;

export function AirQualityCard({ airQuality }: AirQualityCardProps) {
  return (
    <div className="glass-card">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Air Quality Index
      </h3>
      <div className="flex items-center gap-3 mb-4">
        <span
          className={`text-3xl font-bold ${getAqiColor(airQuality.aqi)}`}
        >
          {airQuality.aqi}
        </span>
        <span
          className={`text-sm font-medium ${getAqiColor(airQuality.aqi)}`}
        >
          {getAqiLabel(airQuality.aqi)}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {pollutants.map(({ key, label, unit }) => (
          <div
            key={key}
            className="bg-white/10 dark:bg-black/10 rounded-lg p-2 text-center"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
            <p className="text-sm font-semibold text-gray-800 dark:text-white">
              {airQuality[key as keyof AirQuality]?.toFixed(1)}
            </p>
            <p className="text-[10px] text-gray-400 dark:text-gray-500">
              {unit}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}