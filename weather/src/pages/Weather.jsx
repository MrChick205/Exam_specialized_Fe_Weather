import React from "react";
import useWeather from "../hooks/useWeather";
import SearchBar from "../components/SearchBar";
import UnitsDropdown from "../components/UnitsDropdown";
import StatCard from "../components/StatCard";
import DailyForecast from "../components/DailyForecast";
import NotFound from "./NotFound.jsx";
import HourlyForecast from "../components/HourlyForecast";

export default function WeatherDashboard() {
  const {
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
  } = useWeather("Hanoi");

  const handleSelectSuggestion = (locationName) => {
    setSearchInput(locationName);
    fetchWeather(locationName);
  };

  const formatDateFull = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const current = weather?.current;
  const location = weather?.location;
  const forecast = weather?.forecast;

  const displayTemp = current
    ? Math.round(units.temp === "C" ? current.temp_c : current.temp_f)
    : 0;
  const displayFeelsLike = current
    ? Math.round(units.temp === "C" ? current.feelslike_c : current.feelslike_f)
    : 0;
  const displayWind = current
    ? units.wind === "km/h"
      ? `${current.wind_kph} km/h`
      : `${current.wind_mph} mph`
    : "";
  const displayPrecip = current
    ? units.precip === "mm"
      ? `${current.precip_mm} mm`
      : `${current.precip_in} in`
    : "";

  return (
    <div className="min-h-screen bg-[#0B0C1E] text-white font-sans pb-12">
      <div className="max-w-[1300px] mx-auto p-4 md:p-8">
        {/* HEADER */}
        <header className="flex justify-between items-center mb-6 md:mb-10">
          <div className="flex items-center gap-2 font-bold text-lg md:text-xl text-[#5E7CE2]">
            <img
              src="/src/assets/images/logo.svg"
              alt="Units Icon"
              className="w-45 h-45"
            />
          </div>

          <UnitsDropdown
            units={units}
            setUnits={setUnits}
            isUnitDropdownOpen={isUnitDropdownOpen}
            setIsUnitDropdownOpen={setIsUnitDropdownOpen}
            unitDropdownRef={unitDropdownRef}
            changeUnit={changeUnit}
          />
        </header>

        {/* TITLE & SEARCH */}
        <div className="flex flex-col items-center mb-8 md:mb-12">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-center leading-tight tracking-tight">
            How’s the sky <br className="block md:hidden" /> looking today?
          </h1>

          <SearchBar
            searchInput={searchInput}
            setSearchInput={setSearchInput}
            fetchSuggestions={fetchSuggestions}
            handleSearchSubmit={handleSearchSubmit}
            suggestions={suggestions}
            showSuggestions={showSuggestions}
            setShowSuggestions={setShowSuggestions}
            searchRef={searchRef}
            handleSelectSuggestion={handleSelectSuggestion}
          />
        </div>

        {/* MAIN */}
        {!loading && error ? (
          <NotFound message={error} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-0">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-2 space-y-10">
              {/* MAIN WEATHER CARD */}
              <div
                className="relative rounded-[2.5rem] p-8 md:p-10 shadow-2xl overflow-hidden min-h-[350px] 
                        bg-gradient-to-br from-[#4b63b6] to-[#6f4ad6] text-white flex items-center justify-between"
                style={{
                  backgroundImage:
                    !loading && weather?.location
                      ? "url('/src/assets/images/bg-today-large.svg')"
                      : undefined,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {loading ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#202B3B] z-20 rounded-[2.5rem]">
                    <div className="flex gap-2">
                      <span className="w-3 h-3 bg-white rounded-full animate-bounce"></span>
                      <span className="w-3 h-3 bg-white rounded-full animate-bounce delay-100"></span>
                      <span className="w-3 h-3 bg-white rounded-full animate-bounce delay-200"></span>
                    </div>
                    <p className="text-gray-200 font-medium">Loading...</p>
                  </div>
                ) : (
                  <>
                    {/* LEFT TEXT BLOCK */}
                    <div className="relative z-10 flex flex-col">
                      <h2 className="text-3xl md:text-4xl font-bold tracking-wide">
                        {location?.name}, {location?.country}
                      </h2>
                      <p className="text-white/80 text-lg md:text-xl font-medium mt-2">
                        {formatDateFull(location?.localtime)}
                      </p>
                    </div>

                    {/* RIGHT ICON + TEMPERATURE */}
                    <div className="relative z-10 flex items-center gap-4 md:gap-6">
                      <img
                        src={
                          current
                            ? `https:${current.condition.icon}`
                            : "/src/assets/images/icon-sunny.webp"
                        }
                        alt="condition"
                        className="w-20 h-20 md:w-28 md:h-28 object-contain drop-shadow-md"
                      />

                      <span className="text-[4.5rem] md:text-[6rem] leading-none font-extrabold drop-shadow-sm italic">
                        {displayTemp}°
                      </span>
                    </div>
                  </>
                )}
              </div>
              {/* STATS GRID */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard
                  label="Feels Like"
                  value={!loading && weather ? `${displayFeelsLike}°` : "—"}
                />
                <StatCard
                  label="Humidity"
                  value={!loading && weather ? `${current?.humidity}%` : "—"}
                />
                <StatCard
                  label="Wind"
                  value={!loading && weather ? displayWind : "—"}
                />
                <StatCard
                  label="Precipitation"
                  value={!loading && weather ? displayPrecip : "—"}
                />
              </div>
              {/* DAILY FORECAST */}
              <DailyForecast
                forecast={forecast}
                units={units}
                loading={loading}
              />
            </div>

            {/* RIGHT COLUMN (HOURLY) */}
            <HourlyForecast
              forecast={forecast}
              selectedDayIndex={selectedDayIndex}
              setSelectedDayIndex={setSelectedDayIndex}
              isDayDropdownOpen={isDayDropdownOpen}
              setIsDayDropdownOpen={setIsDayDropdownOpen}
              dayDropdownRef={dayDropdownRef}
              units={units}
              loading={loading}
            />
          </div>
        )}
      </div>

      {/* Global Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #3B4B5F; border-radius: 10px; }
      `}</style>
    </div>
  );
}

// components have been moved to `src/components/*`
