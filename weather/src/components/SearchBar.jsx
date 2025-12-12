import React from "react";
import { Search, MapPin } from "lucide-react";

export default function SearchBar({
  searchInput,
  setSearchInput,
  fetchSuggestions,
  handleSearchSubmit,
  suggestions,
  showSuggestions,
  setShowSuggestions,
  searchRef,
  handleSelectSuggestion,
}) {
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    fetchSuggestions(value);
  };

  return (
    <div className="w-full max-w-[800px] relative" ref={searchRef}>
      <div className="flex flex-col md:flex-row items-center gap-3 w-full">
        <form onSubmit={handleSearchSubmit} className="w-full relative group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-5 text-gray-400 group-focus-within:text-[#5E7CE2] transition-colors">
            <Search size={20} />
          </div>
          <input
            type="text"
            value={searchInput}
            onChange={handleInputChange}
            placeholder="Search for a place..."
            className="w-full bg-[#1E2633] text-white py-4 pl-14 pr-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5E7CE2] placeholder-gray-500 transition shadow-lg text-base md:text-lg"
          />
        </form>

        <button
          onClick={handleSearchSubmit}
          className="w-full md:w-auto bg-[#5E7CE2] hover:bg-[#4b63b6] text-white px-6 py-4 rounded-2xl font-medium transition-all shadow-lg text-sm"
        >
          Search
        </button>
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <ul className="absolute top-full left-0 right-0 mt-3 bg-[#202B3B] rounded-xl border border-white/5 shadow-2xl max-h-60 overflow-y-auto custom-scrollbar z-50">
          {suggestions.map((item) => (
            <li
              key={item.id || `${item.name}-${item.country}`}
              onClick={() => handleSelectSuggestion(item.name)}
              className="px-4 py-3 hover:bg-[#2C2C42] cursor-pointer flex items-center gap-3 text-sm text-gray-200 border-b border-white/5 last:border-0"
            >
              <MapPin size={16} className="text-gray-500" />
              <span>
                <span className="font-semibold text-white">{item.name}</span>,{" "}
                {item.country}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
