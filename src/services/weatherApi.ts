import axios from 'axios';
import type {
  Coordinates,
  City,
  CurrentWeather,
  HourlyForecast,
  DailyForecast,
  AirQuality,
} from '../types/weather';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = import.meta.env.VITE_OPENWEATHER_BASE_URL;
const GEO_URL = import.meta.env.VITE_OPENWEATHER_GEO_URL;

const api = axios.create({
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      const message = data?.message || 'An unexpected error occurred';
      throw new Error(`API Error ${status}: ${message}`);
    }
    if (error.request) {
      throw new Error('Network error: Please check your internet connection');
    }
    throw error;
  }
);

function kelvinToCelsius(k: number): number {
  return Math.round((k - 273.15) * 10) / 10;
}

function parseCurrentWeather(data: any): CurrentWeather {
  return {
    id: data.weather[0].id,
    dt: data.dt,
    temp: kelvinToCelsius(data.main.temp),
    feelsLike: kelvinToCelsius(data.main.feels_like),
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    visibility: data.visibility,
    windSpeed: data.wind.speed,
    windDeg: data.wind.deg,
    clouds: data.clouds.all,
    uvi: 0,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    main: data.weather[0].main,
    name: data.name,
  };
}

function parseHourlyForecast(data: any[]): HourlyForecast[] {
  return data.slice(0, 24).map((item: any) => ({
    dt: item.dt,
    temp: kelvinToCelsius(item.temp),
    feelsLike: kelvinToCelsius(item.feels_like),
    humidity: item.humidity,
    windSpeed: item.wind_speed,
    windDeg: item.wind_deg,
    pop: item.pop,
    clouds: item.clouds,
    description: item.weather[0].description,
    icon: item.weather[0].icon,
  }));
}

function parseDailyForecast(data: any[]): DailyForecast[] {
  return data.slice(0, 5).map((item: any) => ({
    dt: item.dt,
    tempDay: kelvinToCelsius(item.temp.day),
    tempMin: kelvinToCelsius(item.temp.min),
    tempMax: kelvinToCelsius(item.temp.max),
    feelsLikeDay: kelvinToCelsius(item.feels_like.day),
    humidity: item.humidity,
    pressure: item.pressure,
    windSpeed: item.wind_speed,
    windDeg: item.wind_deg,
    clouds: item.clouds,
    pop: item.pop,
    uvi: item.uvi,
    description: item.weather[0].description,
    icon: item.weather[0].icon,
    sunrise: item.sunrise,
    sunset: item.sunset,
  }));
}

function parseAirQuality(data: any): AirQuality {
  const components = data.list[0].components;
  return {
    aqi: data.list[0].main.aqi,
    co: components.co,
    no: components.no,
    no2: components.no2,
    o3: components.o3,
    so2: components.so2,
    pm2_5: components.pm2_5,
    pm10: components.pm10,
    nh3: components.nh3,
  };
}

export async function searchCities(query: string): Promise<City[]> {
  const { data } = await api.get(`${GEO_URL}/direct`, {
    params: {
      q: query,
      limit: 5,
      appid: API_KEY,
    },
  });
  return data.map((item: any) => ({
    name: item.name,
    lat: item.lat,
    lon: item.lon,
    country: item.country,
    state: item.state,
  }));
}

export async function getWeatherByCoords(coords: Coordinates): Promise<{
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  airQuality: AirQuality | null;
}> {
  const [weatherRes, oneCallRes, airRes] = await Promise.allSettled([
    api.get(`${BASE_URL}/weather`, {
      params: { lat: coords.lat, lon: coords.lon, appid: API_KEY },
    }),
    api.get(`${BASE_URL}/onecall`, {
      params: {
        lat: coords.lat,
        lon: coords.lon,
        exclude: 'minutely,alerts',
        appid: API_KEY,
      },
    }),
    api.get(`${BASE_URL}/air_pollution`, {
      params: { lat: coords.lat, lon: coords.lon, appid: API_KEY },
    }),
  ]);

  if (weatherRes.status === 'rejected') throw weatherRes.reason;
  if (oneCallRes.status === 'rejected') throw oneCallRes.reason;

  const current = parseCurrentWeather(weatherRes.value.data);
  const oneCallData = oneCallRes.value.data;

  current.uvi = oneCallData.current?.uvi ?? 0;

  return {
    current,
    hourly: parseHourlyForecast(oneCallData.hourly),
    daily: parseDailyForecast(oneCallData.daily),
    airQuality:
      airRes.status === 'fulfilled'
        ? parseAirQuality(airRes.value.data)
        : null,
  };
}

export async function getCurrentWeatherByCoords(
  coords: Coordinates
): Promise<CurrentWeather> {
  const { data } = await api.get(`${BASE_URL}/weather`, {
    params: {
      lat: coords.lat,
      lon: coords.lon,
      appid: API_KEY,
    },
  });
  return parseCurrentWeather(data);
}