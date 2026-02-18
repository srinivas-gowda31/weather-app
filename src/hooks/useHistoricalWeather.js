/**
 * Hook: fetch historical weather for past 7 days
 */

import { useState, useCallback } from 'react';
import { getHistoricalWeather } from '../services/api';
import { getPastDays } from '../utils/date';

export function useHistoricalWeather() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHistorical = useCallback(async (query, units = 'm', days = 7) => {
    if (!query?.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const pastDays = getPastDays(days);
      const start = pastDays[0];
      const end = pastDays[pastDays.length - 1];
      const res = await getHistoricalWeather(query, start, end, units);
      setData(res);
    } catch (err) {
      setError(err.message || 'Historical data not available');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchHistorical };
}
