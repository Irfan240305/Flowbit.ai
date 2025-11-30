import { useState } from 'react';
import { searchLocation } from '../utils/geocoding';
import type { SearchResult, MapState } from '../types';

interface SearchBarProps {
  onMapStateChange: (state: Partial<MapState>) => void;
}

export default function SearchBar({ onMapStateChange }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      setShowResults(false);
      return;
    }

    setLoading(true);
    try {
      const searchResults = await searchLocation(value);
      setResults(searchResults);
      setShowResults(true);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && results.length > 0) {
      handleSelectLocation(results[0]);
    }
  };

  const handleSelectLocation = (result: SearchResult) => {
    const lat = typeof result.lat === 'string' ? parseFloat(result.lat) : result.lat;
    const lon = typeof result.lon === 'string' ? parseFloat(result.lon) : result.lon;

    onMapStateChange({
      center: [lat, lon],
      zoom: 12,
    });

    setQuery('');
    setResults([]);
    setShowResults(false);
  };

  return (
    <div className="relative">
      <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
        Search Location
      </label>
      <input
        id="search"
        type="text"
        value={query}
        onChange={handleSearch}
        onKeyDown={handleKeyDown}
        placeholder="Search for a location..."
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
      />

      {loading && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg p-2 text-center text-sm text-gray-600">
          Searching...
        </div>
      )}

      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
          {results.map((result, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectLocation(result)}
              className="w-full text-left px-4 py-2 hover:bg-gray-100 border-b border-gray-200 last:border-b-0 transition"
            >
              <div className="text-sm font-medium text-gray-900">{result.display_name}</div>
            </button>
          ))}
        </div>
      )}

      {showResults && query && results.length === 0 && !loading && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg p-3 text-center text-sm text-gray-600">
          No results found
        </div>
      )}
    </div>
  );
}
