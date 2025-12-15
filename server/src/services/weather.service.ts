import type { WeatherResult } from "../types/weather.types";

const WEATHER_API_BASE = process.env.WEATHERAPI_BASE_URL ?? "https://api.weatherapi.com";
const WEATHER_API_KEY = process.env.WEATHERAPI_KEY;

function requireApiKey(): string {
  if (!WEATHER_API_KEY) {
    throw new Error("Missing WEATHERAPI_KEY");
  }
  return WEATHER_API_KEY;
}

function normalizeText(input: string): string {
  return input
    .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeKey(input: string): string {
  return input.trim().toLowerCase();
}

function extractCityCandidates(text: string): string[] {
  const words = normalizeText(text).split(" ").filter(Boolean);
  const candidates: string[] = [];

  for (let i = 0; i < words.length; i++) {
    for (let len = 2; len <= 3; len++) {
      const slice = words.slice(i, i + len);
      if (slice.length < len) continue;

      const phrase = slice.join(" ");
      if (phrase.length >= 3) {
        candidates.push(phrase);
      }
    }
  }

  return [...new Set(candidates)];
}

async function fetchJson<T>(url: URL): Promise<T | null> {
  const res = await fetch(url);
  if (!res.ok) return null;
  return (await res.json()) as T;
}

type SearchResult = {
  name: string;
  lat: number;
  lon: number;
  region?: string;
  country?: string;
};

async function findCity(query: string): Promise<SearchResult | null> {
  requireApiKey();

  const q = query.trim();
  if (q.length < 3) return null;

  const url = new URL("/v1/search.json", WEATHER_API_BASE);
  url.searchParams.set("key", WEATHER_API_KEY!);
  url.searchParams.set("q", q);

  const results = await fetchJson<SearchResult[]>(url);
  if (!Array.isArray(results) || results.length === 0) return null;

  const nq = normalizeKey(q);
  const exact = results.find(
    (r) => normalizeKey(r.name) === nq
  );
  if (exact) return exact;

  const prefix = results.find((r) =>
    normalizeKey(r.name).startsWith(nq)
  );
  if (prefix) return prefix;

  return null;
}

type CurrentWeatherResponse = {
  location: { name: string; lat: number; lon: number };
  current: {
    temp_c: number;
    is_day: number;
    condition: { text: string; icon: string; code: number };
    last_updated: string;
  };
};

async function getCurrentWeather(
  lat: number,
  lon: number
): Promise<WeatherResult | null> {
  const url = new URL("/v1/current.json", WEATHER_API_BASE);
  url.searchParams.set("key", requireApiKey());
  url.searchParams.set("q", `${lat},${lon}`);

  const data = await fetchJson<CurrentWeatherResponse>(url);
  if (!data) return null;

  const rawIcon = data.current.condition.icon ?? "";
  const iconUrl = rawIcon.startsWith("//")
    ? `https:${rawIcon}`
    : rawIcon;

  return {
    city: data.location.name,
    lat: data.location.lat,
    lon: data.location.lon,
    tempC: data.current.temp_c,
    isDay: data.current.is_day === 1,
    conditionText: data.current.condition.text,
    iconUrl,
    code: data.current.condition.code,
    lastUpdated: data.current.last_updated,
  };
}

export async function getWeatherFromText(
  text: string
): Promise<WeatherResult | null> {
  const candidates = extractCityCandidates(text);

  for (const candidate of candidates) {
    const city = await findCity(candidate);
    if (!city) continue;

    const weather = await getCurrentWeather(city.lat, city.lon);
    if (weather) return weather;
  }

  return null;
}
