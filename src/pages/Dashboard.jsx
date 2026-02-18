/**
 * Weather dashboard – current weather only (free tier)
 */

import { useState, useEffect, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Skeleton from '../components/Skeleton';
import CurrentWeather from '../components/weather/CurrentWeather';
import { useWeather } from '../hooks/useWeather';
import { DEFAULT_QUERY } from '../utils/constants';

export default function Dashboard() {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [units] = useState('m');

  const { data: currentData, loading: currentLoading, error: currentError, fetchWeather } = useWeather(query);

  const handleSearch = useCallback(({ query: q }) => {
    const searchQuery = q?.query || q?.label || q;
    if (typeof searchQuery === 'string' && searchQuery.trim()) {
      setQuery(searchQuery.trim());
    }
  }, []);

  useEffect(() => {
    fetchWeather(query, units);
  }, [query, units, fetchWeather]);

  useEffect(() => {
    if (!query) return;
    const REFRESH_INTERVAL_MS = 2 * 60 * 1000;
    const intervalId = setInterval(() => {
      fetchWeather(query, units, true);
    }, REFRESH_INTERVAL_MS);
    return () => clearInterval(intervalId);
  }, [query, units, fetchWeather]);

  const requestUnit = currentData?.request?.unit || units;

  return (
    <div className="min-h-screen weather-page px-4 py-6 sm:py-10 relative z-10">
      <div className="max-w-2xl mx-auto space-y-8 relative z-10">
        <header className="text-center space-y-8 animate-fade-in">
          <div>
            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight gradient-text drop-shadow-2xl">
              Weather
            </h1>
            <p className="text-white/60 text-sm sm:text-base mt-2 font-medium">Search any city or country</p>
          </div>
          <div className="flex justify-center">
            <SearchBar
              placeholder="Search city or country..."
              onSelect={handleSearch}
              initialValue={
                currentData?.location
                  ? [currentData.location.name, currentData.location.country].filter(Boolean).join(', ')
                  : query
              }
            />
          </div>
        </header>

        <section className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {currentError && (
            <ErrorMessage message={currentError} onRetry={() => fetchWeather(query, units)} />
          )}
          {currentLoading && !currentData && <Skeleton count={1} />}
          {currentData && (
            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <CurrentWeather data={currentData} units={requestUnit} />
            </div>
          )}
        </section>
      </div>

      {currentLoading && !currentData && !currentError && <Loader fullScreen />}
    </div>
  );
}
