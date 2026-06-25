export interface Coordinates {
  lat: number;
  lon: number;
}

export interface City {
  name: string;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}

export interface CurrentWeather {
  id: number;
  dt: number;
  temp: number;
  feelsLike: number;
  humidity: number;
  pressure: number;
  visibility: number;
  windSpeed: number;
  windDeg: number;
  clouds: number;
  uvi: number;
  sunrise: number;
  sunset: number;
  description: string;
  icon: string;
  main: string;
  name: string;
}

export interface HourlyForecast {
  dt: number;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDeg: number;
  pop: number;
  clouds: number;
  description: string;
  icon: string;
}

export interface DailyForecast {
  dt: number;
  tempDay: number;
  tempMin: number;
  tempMax: number;
  feelsLikeDay: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  windDeg: number;
  clouds: number;
  pop: number;
  uvi: number;
  description: string;
  icon: string;
  sunrise: number;
  sunset: number;
}

export interface AirQuality {
  aqi: number;
  co: number;
  no: number;
  no2: number;
  o3: number;
  so2: number;
  pm2_5: number;
  pm10: number;
  nh3: number;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  airQuality: AirQuality | null;
}

export type TemperatureUnit = 'celsius' | 'fahrenheit';

export type ThemeMode = 'light' | 'dark';