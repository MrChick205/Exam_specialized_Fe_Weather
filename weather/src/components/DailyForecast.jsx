import React from "react";

export default function DailyForecast({ forecast, units, loading }) {
  const temp = (d) =>
    Math.round(units.temp === "C" ? d.day.maxtemp_c : d.day.maxtemp_f);
  const tempMin = (d) =>
    Math.round(units.temp === "C" ? d.day.mintemp_c : d.day.mintemp_f);

  const getDayName = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { weekday: "short" });
  };

  return (
    <div className="bg-[#161625] rounded-[2rem] p-6 border border-white/5">
      <h3 className="text-lg font-bold mb-4 text-gray-200 flex items-center gap-2">
        Daily forecast
      </h3>

      <div className="grid grid-cols-3 gap-4 md:grid-cols-7">
        {loading || !forecast
          ? Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className="bg-[#202B3B] rounded-2xl h-32 animate-pulse border border-white/5"
              ></div>
            ))
          : forecast?.forecastday.map((day, index) => (
              <div
                key={index}
                className="bg-[#202B3B] rounded-2xl p-3 flex flex-col items-center justify-center gap-2 border border-white/5"
              >
                <span className="text-xs text-gray-400 font-bold uppercase">
                  {getDayName(day.date)}
                </span>
                <img
                  src={`https:${day.day.condition.icon}`}
                  alt="icon"
                  className="w-10 h-10 object-contain"
                />
                <div className="flex flex-col items-center text-sm font-semibold">
                  <span className="text-white">{temp(day)}°</span>
                  <span className="text-xs text-gray-500">{tempMin(day)}°</span>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}
