/**
 * Hook: fetch current weather with loading and error state
 */

import { useState, useCallback } from 'react';
import { getCurrentWeather } from '../services/api';

export function useWeather(initialQuery = 'Mumbai, India') {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState(initialQuery);

  const fetchWeather = useCallback(async (q, units = 'm', skipCache = false) => {
    const searchQuery = typeof q === 'string' ? q.trim() : query;
    if (!searchQuery) return;
    setLoading(true);
    setError(null);
    try {
      const res = await getCurrentWeather(searchQuery, units, !skipCache);
      setData(res);
      setQuery(searchQuery);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [query]);

  return { data, loading, error, query, fetchWeather };
}
