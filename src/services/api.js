/**
 * Weatherstack API client with caching.
 * Base URL: https://api.weatherstack.com
 */

import axios from 'axios';
import { getCacheKey, getCached, setCached } from '../utils/cache';
import { CACHE_TTL_MS } from '../utils/constants';

const BASE_URL = 'https://api.weatherstack.com';

function getApiKey() {
  const key = import.meta.env.VITE_WEATHER_API_KEY;
  if (!key) {
    throw new Error('VITE_WEATHER_API_KEY is not set. Add it to your .env file.');
  }
  return key;
}

/**
 * Build URL with required access_key and optional params
 */
function buildUrl(endpoint, params = {}) {
  const key = getApiKey();
  const search = new URLSearchParams({ access_key: key, ...params });
  return `${BASE_URL}/${endpoint}?${search.toString()}`;
}

/**
 * Fetch with cache: check cache first, then request, then store.
 */
async function fetchWithCache(endpoint, params = {}, useCache = true) {
  const cacheKey = getCacheKey(endpoint, params);
  if (useCache) {
    const cached = getCached(cacheKey);
    if (cached) return cached;
  }

  const url = buildUrl(endpoint, params);
  const { data } = await axios.get(url, { timeout: 15000 });

  if (data?.success === false && data?.error) {
    const err = new Error(data.error.info || data.error.type || 'API Error');
    err.code = data.error.code;
    throw err;
  }

  if (useCache) {
    setCached(cacheKey, data, CACHE_TTL_MS);
  }
  return data;
}

/**
 * Current weather for a location
 * @param {string} query - City name, ZIP, IP, or "fetch:ip"
 * @param {string} units - m (metric), f (fahrenheit), s (scientific)
 * @param {boolean} useCache - if false, always fetch fresh data (for real-time refresh)
 */
export async function getCurrentWeather(query, units = 'm', useCache = true) {
  return fetchWithCache('current', { query, units }, useCache);
}

/**
 * Autocomplete / location lookup (Standard plan+)
 */
export async function autocomplete(query) {
  if (!query || query.trim().length < 2) return { results: [] };
  const data = await fetchWithCache('autocomplete', { query });
  return data;
}

/**
 * Historical weather for a single date or date range
 * historical_date=YYYY-MM-DD or historical_date_start & historical_date_end (max 60 days)
 */
export async function getHistoricalWeather(query, historicalDateStart, historicalDateEnd = null, units = 'm') {
  const params = { query, units };
  if (historicalDateEnd) {
    params.historical_date_start = historicalDateStart;
    params.historical_date_end = historicalDateEnd;
  } else {
    params.historical_date = historicalDateStart;
  }
  return fetchWithCache('historical', params);
}

/**
 * 7-day forecast (Professional plan+)
 */
export async function getForecast(query, forecastDays = 7, units = 'm') {
  return fetchWithCache('forecast', { query, forecast_days: forecastDays, units });
}
