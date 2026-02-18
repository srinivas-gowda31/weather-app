/**
 * Hook: fetch 7-day forecast
 */

import { useState, useCallback } from 'react';
import { getForecast } from '../services/api';

export function useForecast() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchForecast = useCallback(async (query, units = 'm', days = 7) => {
    if (!query?.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await getForecast(query, days, units);
      setData(res);
    } catch (err) {
      setError(err.message || 'Forecast not available');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchForecast };
}
