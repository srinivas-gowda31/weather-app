/**
 * Hook: location autocomplete with debounce
 */

import { useState, useCallback, useRef } from 'react';
import { autocomplete } from '../services/api';

const DEBOUNCE_MS = 300;

export function useAutocomplete() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const timerRef = useRef(null);

  const search = useCallback(async (searchTerm) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const term = (searchTerm || '').trim();
    if (term.length < 2) {
      setResults([]);
      return;
    }
    timerRef.current = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await autocomplete(term);
        setResults(data?.results || []);
      } catch (err) {
        setResults([]);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, DEBOUNCE_MS);
  }, []);

  const clear = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setResults([]);
    setError(null);
  }, []);

  return { results, loading, error, search, clear };
}
