/**
 * Countries in alphabetical order for search fallback
 */

export const COUNTRIES_ALPHABETICAL = [
  'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Australia', 'Austria',
  'Bahrain', 'Bangladesh', 'Belgium', 'Brazil', 'Bulgaria', 'Canada',
  'Chile', 'China', 'Colombia', 'Croatia', 'Czech Republic', 'Denmark',
  'Egypt', 'Ethiopia', 'Finland', 'France', 'Germany', 'Ghana', 'Greece',
  'Hong Kong', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq',
  'Ireland', 'Israel', 'Italy', 'Japan', 'Jordan', 'Kenya', 'Kuwait',
  'Lebanon', 'Malaysia', 'Mexico', 'Morocco', 'Netherlands', 'New Zealand',
  'Nigeria', 'Norway', 'Oman', 'Pakistan', 'Philippines', 'Poland',
  'Portugal', 'Qatar', 'Romania', 'Russia', 'Saudi Arabia', 'Singapore',
  'South Africa', 'South Korea', 'Spain', 'Sri Lanka', 'Sweden', 'Switzerland',
  'Taiwan', 'Thailand', 'Turkey', 'Ukraine', 'United Arab Emirates',
  'United Kingdom', 'United States', 'Vietnam', 'Zimbabwe',
].sort((a, b) => a.localeCompare(b));

/**
 * Filter countries by search term (case-insensitive)
 */
export function filterCountriesBySearch(searchTerm, limit = 50) {
  const term = (searchTerm || '').trim().toLowerCase();
  if (!term) return COUNTRIES_ALPHABETICAL.slice(0, limit);
  return COUNTRIES_ALPHABETICAL
    .filter((country) => country.toLowerCase().includes(term))
    .slice(0, limit);
}
