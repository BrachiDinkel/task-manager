import type { WeatherResult } from "../types/weather";
import { getIdToken } from "./auth.service";

const API_URL = import.meta.env.VITE_API_URL as string;

function getApiUrl() {
  if (!API_URL) throw new Error("Missing VITE_API_URL. Please set it in frontend/.env");
  return API_URL;
}

async function getAuthHeader() {
  const token = await getIdToken();
  if (!token) throw new Error("Not authenticated");
  return { Authorization: `Bearer ${token}` };
}

const cache = new Map<string, WeatherResult | null>();
const inFlight = new Map<string, Promise<WeatherResult | null>>();

function keyOf(text: string) {
  return text.trim().toLowerCase();
}

export function invalidateWeather(text: string) {
  const key = keyOf(text);
  if (!key) return;
  cache.delete(key);
  inFlight.delete(key);
}

export function clearWeatherCache() {
  cache.clear();
  inFlight.clear();
}

export async function getWeatherForText(text: string): Promise<WeatherResult | null> {
  const key = keyOf(text);
  if (!key) return null;

  if (cache.has(key)) return cache.get(key)!;
  if (inFlight.has(key)) return inFlight.get(key)!;

  const p = (async () => {
    try {
      const url = new URL(`${getApiUrl()}/api/weather`);
      url.searchParams.set("text", text);

      const res = await fetch(url.toString(), { headers: await getAuthHeader() });
      if (!res.ok) return null;

      const data = (await res.json()) as { weather?: WeatherResult | null };
      return data.weather ?? null;
    } catch {
      return null;
    } finally {
      inFlight.delete(key);
    }
  })();

  inFlight.set(key, p);

  const result = await p;
  cache.set(key, result);
  return result;
}
