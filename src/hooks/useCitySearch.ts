import { useState } from 'react';
import type { FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { searchCity } from '../services/WeatherService';
import type { Location } from '../types/type';

export function useCitySearch(onSelectCity: (city: Location) => void) {
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const cityQuery = useQuery({
    queryKey: ['cities', submittedQuery.toLowerCase()],
    queryFn: ({ signal }) => searchCity(submittedQuery, signal),
    enabled: submittedQuery.length >= 2,
    staleTime: 10 * 60 * 1000,
  });

  const cities = cityQuery.data ?? [];
  const searching = cityQuery.isFetching;

  function handleQueryChange(value: string) {
    setQuery(value);
    setSubmittedQuery('');
    setValidationError(null);
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const keyword = query.trim();

    if (keyword.length < 2) {
      setValidationError('Enter at least 2 characters.');
      return;
    }

    setValidationError(null);

    if (keyword.toLowerCase() === submittedQuery.toLowerCase()) {
      void cityQuery.refetch();
    } else {
      setSubmittedQuery(keyword);
    }
  }

  function handleSelectCity(city: Location) {
    onSelectCity(city);
    setQuery('');
    setSubmittedQuery('');
  }

  const searchError =
    validationError ??
    (cityQuery.error instanceof Error ? cityQuery.error.message : null) ??
    (submittedQuery && cityQuery.isSuccess && cities.length === 0
      ? 'No matching city found.'
      : null);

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
