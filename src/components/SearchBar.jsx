import { useState, useEffect } from 'react';

const SearchBar = ({ onSearch, placeholder = "Search space biology research..." }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Sample suggested searches for enhanced UX
  const suggestedSearches = [
    "microgravity plant growth",
    "bone density loss",
    "radiation protection",
    "muscle atrophy",
    "space food cultivation"
  ];
  
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    onSearch(suggestion);
    setShowSuggestions(false);
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setShowSuggestions(false);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto relative">
      <div className="relative">
        <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-nasa-red">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full px-14 py-4 text-lg text-white rounded-lg border border-gray-600 bg-nasa-gray placeholder-gray-400 transition-all duration-300 focus:shadow-glow"
          style={{ 
            borderColor: isFocused ? '#0B3D91' : '#4a5568',
            boxShadow: isFocused ? '0 0 15px rgba(11, 61, 145, 0.3)' : 'none'
          }}
          onFocus={() => {
            setIsFocused(true);
            setShowSuggestions(true);
          }}
          onBlur={() => setIsFocused(false)}
          onClick={(e) => {
            e.stopPropagation();
            setShowSuggestions(true);
          }}
        />
        <button
          type="submit"
          className="absolute right-3 top-1/2 transform -translate-y-1/2 px-6 py-2 rounded-md text-white font-medium bg-nasa-blue hover:bg-blue-700 transition-all duration-300"
        >
          Search
        </button>
      </div>

      {/* Suggested searches */}
      {showSuggestions && query.length === 0 && (
        <div 
          className="absolute z-10 mt-1 w-full bg-space-light rounded-lg border border-gray-700 shadow-xl animate-fade-in overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-2 border-b border-gray-700">
            <p className="text-xs text-gray-400 px-2 py-1">SUGGESTED SEARCHES</p>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {suggestedSearches.map((suggestion, index) => (
              <div 
                key={index}
                className="px-4 py-2 hover:bg-nasa-gray cursor-pointer flex items-center text-gray-300 hover:text-white"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <svg className="w-4 h-4 mr-2 text-nasa-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {suggestion}
              </div>
            ))}
          </div>
        </div>
      )}
    </form>
  );
};

export default SearchBar;