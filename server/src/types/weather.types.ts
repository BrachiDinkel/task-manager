export type WeatherResult = {
  city: string;
  lat: number;
  lon: number;
  tempC: number;
  isDay: boolean;
  conditionText: string;
  iconUrl: string;
  code: number;
  lastUpdated: string;
};
