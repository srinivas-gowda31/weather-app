/**
 * Simple localStorage cache with TTL (time-to-live).
 * Used for API response caching (10 minutes).
 */

const CACHE_PREFIX = 'weather_cache_';
const DEFAULT_TTL_MS = 10 * 60 * 1000; // 10 minutes

/**
 * Get cache key from endpoint and params
 */
export function getCacheKey(endpoint, params = {}) {
  const paramStr = JSON.stringify(params);
  return `${CACHE_PREFIX}${endpoint}_${paramStr}`;
}

/**
 * Get cached value if not expired
 * @returns {*} Parsed value or null if miss/expired
 */
export function getCached(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { value, expiresAt } = JSON.parse(raw);
    if (Date.now() > expiresAt) {
      localStorage.removeItem(key);
      return null;
    }
    return value;
  } catch {
    return null;
  }
}

/**
 * Set cache with TTL
 */
export function setCached(key, value, ttlMs = DEFAULT_TTL_MS) {
  try {
    const item = {
      value,
      expiresAt: Date.now() + ttlMs,
    };
    localStorage.setItem(key, JSON.stringify(item));
  } catch {
    // quota exceeded or disabled
  }
}

/**
 * Clear all app caches
 */
export function clearCache() {
  try {
    const keys = Object.keys(localStorage).filter((k) => k.startsWith(CACHE_PREFIX));
    keys.forEach((k) => localStorage.removeItem(k));
  } catch {}
}
