/**
 * App constants
 */

export const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export const WEATHERSTACK_BASE = 'https://api.weatherstack.com';

export const DEFAULT_QUERY = 'Mumbai, India';

export const UNIT_LABELS = {
  m: { temp: '°C', speed: 'km/h', precip: 'mm', pressure: 'mb' },
  f: { temp: '°F', speed: 'mph', precip: 'in', pressure: 'mb' },
  s: { temp: 'K', speed: 'km/h', precip: 'mm', pressure: 'mb' },
};
