import { useState, type FormEvent } from 'react';
import type { Location } from '../types/type';
import { searchCity } from '../services/WeatherService';

export function useCitySearch(onSelectCity: (city: Location) => void) {
  const [query, setQuery] = useState('');
  const [cities, setCitites] = useState<Location[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!query.trim() || searching) return;

    setSearching(true);
    setSearchError(null);
    setCitites([]);

    try {
      const results = await searchCity(query.trim());

      if (results.length === 0) {
        setSearchError('No matching city found.');
        return;
      }

      setCitites(results);
    } catch (err) {
      setSearchError(
        err instanceof Error ? err.message : 'Failed to search city.',
      );
    } finally {
      setSearching(false);
    }
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    setSearchError(null);
    setCitites([]);
  }

  function handleSelectCity(city: Location) {
    onSelectCity(city);

    setCitites([]);
    setQuery('');
    setSearchError(null);
  }

  return {
    query,
    cities,
    searching,
    searchError,
    handleSearch,
    handleQueryChange,
    handleSelectCity,
  };
}
