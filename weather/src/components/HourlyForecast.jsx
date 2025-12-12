import React from "react";
import { ChevronDown, Check } from "lucide-react";

export default function HourlyForecast({
  forecast,
  selectedDayIndex,
  setSelectedDayIndex,
  isDayDropdownOpen,
  setIsDayDropdownOpen,
  dayDropdownRef,
  units,
  loading,
}) {
  const getDisplayDayName = (dateStr, index) => {
    if (index === 0) return "Today";
    return new Date(dateStr).toLocaleDateString("en-US", { weekday: "long" });
  };
  const formatTime = (timeEpoch) =>
    new Date(timeEpoch * 1000).toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    });
  const temp = (h) => Math.round(units.temp === "C" ? h.temp_c : h.temp_f);

  return (
    <div className="lg:col-span-1">
      <div className="bg-[#161625] rounded-[2rem] p-6 h-full min-h-[560px] flex flex-col border border-white/5">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-200">Hourly forecast</h3>

          {!loading && forecast && (
            <div className="relative" ref={dayDropdownRef}>
              <button
                className={`flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                  isDayDropdownOpen
                    ? "bg-[#363650] text-white"
                    : "bg-[#2C2C42] text-gray-400 hover:bg-[#363650]"
                }`}
                onClick={() => setIsDayDropdownOpen(!isDayDropdownOpen)}
              >
                {getDisplayDayName(
                  forecast?.forecastday[selectedDayIndex].date,
                  selectedDayIndex
                )}
                <ChevronDown size={14} />
              </button>

              {isDayDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-[#2C2C42] rounded-xl p-2 shadow-xl z-20 border border-white/5">
                  {forecast?.forecastday.map((day, index) => (
                    <div
                      key={index}
                      className={`flex justify-between items-center px-3 py-2 rounded-lg text-xs cursor-pointer transition ${
                        selectedDayIndex === index
                          ? "bg-[#363650] text-white"
                          : "text-gray-300 hover:bg-white/5"
                      }`}
                      onClick={() => {
                        setSelectedDayIndex(index);
                        setIsDayDropdownOpen(false);
                      }}
                    >
                      <span>{getDisplayDayName(day.date, index)}</span>
                      {selectedDayIndex === index && <Check size={12} />}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 overflow-y-auto custom-scrollbar pr-2 flex-grow h-0 max-h-[600px] lg:max-h-none">
          {loading || !forecast
            ? Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="h-16 rounded-2xl bg-[#202B3B] animate-pulse border border-white/5"
                ></div>
              ))
            : forecast?.forecastday[selectedDayIndex].hour.map((hour, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between px-5 py-3 rounded-2xl bg-[#202B3B] border border-white/5 hover:border-white/10 transition"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-gray-400 w-16">
                      {formatTime(hour.time_epoch)}
                    </span>
                    <img
                      src={`https:${hour.condition.icon}`}
                      alt="icon"
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <span className="text-base font-bold text-white">
                    {temp(hour)}°
                  </span>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}
