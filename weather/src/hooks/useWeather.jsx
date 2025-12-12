import { useEffect, useState, useRef } from "react";
import {
  fetchWeatherByQuery,
  fetchLocationSuggestions,
} from "../services/weatherApi";

export default function useWeather(initialQuery = "Hanoi") {
  const [query, setQuery] = useState(initialQuery);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search State
  const [searchInput, setSearchInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);

  // Dropdown States
  const [isUnitDropdownOpen, setIsUnitDropdownOpen] = useState(false);
  const unitDropdownRef = useRef(null);

  const [isDayDropdownOpen, setIsDayDropdownOpen] = useState(false);
  const dayDropdownRef = useRef(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  // Settings State
  const [units, setUnits] = useState({ temp: "C", wind: "km/h", precip: "mm" });

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        unitDropdownRef.current &&
        !unitDropdownRef.current.contains(event.target)
      ) {
        setIsUnitDropdownOpen(false);
      }
      if (
        dayDropdownRef.current &&
        !dayDropdownRef.current.contains(event.target)
      ) {
        setIsDayDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchWeather = async (q) => {
    try {
      setLoading(true);
      setError(null);
      setSelectedDayIndex(0);
      setShowSuggestions(false);
      const data = await fetchWeatherByQuery(q);
      setWeather(data);
      setQuery(q);
    } catch (err) {
      setWeather(null);
      setError(err.message || "No search result found!");
    } finally {
      setLoading(false);
    }
  };

  const fetchSuggestions = async (text) => {
    try {
      const data = await fetchLocationSuggestions(text);
      setSuggestions(data);
      setShowSuggestions(true);
    } catch (err) {
      setSuggestions([]);
    }
  };

  const handleSearchSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!searchInput.trim()) return;
    fetchWeather(searchInput);
  };

  useEffect(() => {
    fetchWeather(query);
  }, []); // eslint-disable-line

  const changeUnit = (type, value) =>
    setUnits((prev) => ({ ...prev, [type]: value }));

  return {
    query,
    weather,
    loading,
    error,
    searchInput,
    setSearchInput,
    suggestions,
    showSuggestions,
    setShowSuggestions,
    searchRef,
    isUnitDropdownOpen,
    setIsUnitDropdownOpen,
    unitDropdownRef,
    isDayDropdownOpen,
    setIsDayDropdownOpen,
    dayDropdownRef,
    selectedDayIndex,
    setSelectedDayIndex,
    units,
    setUnits,
    fetchWeather,
    fetchSuggestions,
    handleSearchSubmit,
    changeUnit,
    setError,
  };
}
