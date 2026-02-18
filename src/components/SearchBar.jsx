/**
 * City/country search with autocomplete and countries fallback (alphabetical)
 */

import { useState, useRef, useEffect, useMemo } from 'react';
import { useAutocomplete } from '../hooks/useAutocomplete';
import { filterCountriesBySearch } from '../utils/countries';

export default function SearchBar({ onSelect, placeholder = 'Search city or country...', initialValue = '' }) {
  const [input, setInput] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const { results, loading, search, clear } = useAutocomplete();
  const wrapperRef = useRef(null);

  useEffect(() => {
    setInput(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (!input.trim()) clear();
    else search(input);
  }, [input, search, clear]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const countryList = useMemo(
    () => (open && input.trim() ? filterCountriesBySearch(input.trim()) : []),
    [open, input]
  );
  const showCountries = open && !loading && results.length === 0 && input.trim().length >= 1;
  const showAutocomplete = open && results.length > 0;
  const hasDropdown = showAutocomplete || showCountries;

  const handleSelect = (item) => {
    const label = [item.name, item.region, item.country].filter(Boolean).join(', ');
    setInput(label);
    setOpen(false);
    const query = item.lat != null && item.lon != null ? `${item.lat},${item.lon}` : item.name;
    onSelect?.({ query, label, lat: item.lat, lon: item.lon });
  };

  const handleSelectCountry = (country) => {
    setInput(country);
    setOpen(false);
    onSelect?.({ query: country, label: country });
  };

  const handleSearchClick = () => {
    const trimmed = input.trim();
    if (trimmed) onSelect?.({ query: trimmed, label: trimmed });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setOpen(false);
      const trimmed = input.trim();
      if (trimmed) onSelect?.({ query: trimmed, label: trimmed });
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-xl mx-auto">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 justify-center">
        <div className="relative flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setOpen(true)}
            placeholder={placeholder}
            className="w-full rounded-2xl glass-input text-white placeholder-white/50
              px-4 py-3.5 pr-11 focus:outline-none focus:ring-0
              transition-all duration-300 animate-fade-in"
            aria-autocomplete="list"
            aria-expanded={open}
          />
          {loading && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          )}
        </div>
        <button
          type="button"
          onClick={handleSearchClick}
          className="rounded-2xl px-6 py-3.5 font-semibold text-white bg-white/15 backdrop-blur-sm
            border border-white/25 hover:bg-white/25 hover:border-white/35 hover:scale-[1.02]
            active:scale-[0.98] transition-all duration-300 shadow-lg hover:shadow-xl animate-fade-in"
        >
          Search
        </button>
      </div>
      <p className="mt-2 text-center text-white/50 text-xs">Type and pick a country or press Enter</p>

      {hasDropdown && (
        <ul
          className="absolute z-30 mt-2 left-0 right-0 rounded-2xl glass-card py-2 max-h-72 overflow-auto border border-white/10 animate-dropdown select-none"
          role="listbox"
          onMouseDown={(e) => e.stopPropagation()}
        >
          {showAutocomplete && results.map((item, i) => (
            <li
              key={`${item.lat}-${item.lon}`}
              role="option"
              tabIndex={0}
              className="px-4 py-3 cursor-pointer text-white hover:bg-white/20 active:bg-white/25 transition-colors list-item-anim touch-manipulation search-dropdown-item"
              style={{ animationDelay: `${i * 30}ms` }}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleSelect(item);
              }}
              onClick={(e) => {
                e.preventDefault();
                handleSelect(item);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSelect(item);
                }
              }}
            >
              {item.name}, {item.region ? `${item.region}, ` : ''}{item.country}
            </li>
          ))}
          {showCountries && (
            <>
              <li className="px-4 py-2 text-white/50 text-xs font-semibold uppercase tracking-wider border-b border-white/10 pointer-events-none">
                Countries (A–Z)
              </li>
              {countryList.length === 0 ? (
                <li className="px-4 py-3 text-white/60 text-sm">No matching country</li>
              ) : (
                countryList.map((country, i) => (
                  <li
                    key={country}
                    role="option"
                    tabIndex={0}
                    className="px-4 py-3 cursor-pointer text-white hover:bg-white/20 active:bg-white/25 transition-colors list-item-anim touch-manipulation search-dropdown-item"
                    style={{ animationDelay: `${i * 25}ms` }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleSelectCountry(country);
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectCountry(country);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectCountry(country);
                      }
                    }}
                  >
                    {country}
                  </li>
                ))
              )}
            </>
          )}
        </ul>
      )}
    </div>
  );
}
