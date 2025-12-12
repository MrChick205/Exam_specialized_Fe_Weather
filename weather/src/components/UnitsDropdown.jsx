import React from "react";
import { ChevronDown, Check } from "lucide-react";

function UnitOption({ label, isActive, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`flex justify-between items-center px-2 py-1.5 rounded-lg text-xs cursor-pointer transition ${
        isActive
          ? "bg-[#363650] text-white font-medium"
          : "text-gray-400 hover:text-white"
      }`}
    >
      <span>{label}</span>
      {isActive && <Check size={12} />}
    </div>
  );
}

export default function UnitsDropdown({
  units,
  setUnits,
  isUnitDropdownOpen,
  setIsUnitDropdownOpen,
  unitDropdownRef,
  changeUnit,
}) {
  return (
    <div className="relative" ref={unitDropdownRef}>
      <button
        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
          isUnitDropdownOpen
            ? "bg-[#2a384b] text-white"
            : "bg-[#202B3B] text-gray-200 hover:bg-[#2a384b]"
        }`}
        onClick={() => setIsUnitDropdownOpen(!isUnitDropdownOpen)}
      >
        <img
          src="/src/assets/images/icon-units.svg"
          alt="Units Icon"
          className="w-4 h-4"
        />
        Units
        <ChevronDown size={14} />
      </button>

      {isUnitDropdownOpen && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-[#202B3B] rounded-xl p-3 shadow-2xl border border-white/5 z-50">
          <div className="mb-3 pb-2 border-b border-white/10">
            <span className="text-xs font-bold text-white block px-2 mb-2">
              Global Switch
            </span>
            <div className="space-y-1">
              <UnitOption
                label="Metric System"
                isActive={units.temp === "C" && units.wind === "km/h"}
                onClick={() =>
                  setUnits({ temp: "C", wind: "km/h", precip: "mm" })
                }
              />
              <UnitOption
                label="Imperial System"
                isActive={units.temp === "F" && units.wind === "mph"}
                onClick={() =>
                  setUnits({ temp: "F", wind: "mph", precip: "in" })
                }
              />
            </div>
          </div>

          <div className="mb-3">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 block px-2">
              Temperature
            </span>
            <div className="space-y-1">
              <UnitOption
                label="Celsius (°C)"
                isActive={units.temp === "C"}
                onClick={() => changeUnit("temp", "C")}
              />
              <UnitOption
                label="Fahrenheit (°F)"
                isActive={units.temp === "F"}
                onClick={() => changeUnit("temp", "F")}
              />
            </div>
          </div>

          <div className="h-px bg-white/10 my-2"></div>

          <div className="mb-3">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 block px-2">
              Wind Speed
            </span>
            <div className="space-y-1">
              <UnitOption
                label="km/h"
                isActive={units.wind === "km/h"}
                onClick={() => changeUnit("wind", "km/h")}
              />
              <UnitOption
                label="mph"
                isActive={units.wind === "mph"}
                onClick={() => changeUnit("wind", "mph")}
              />
            </div>
          </div>

          <div className="h-px bg-white/10 my-2"></div>

          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 block px-2">
              Precipitation
            </span>
            <div className="space-y-1">
              <UnitOption
                label="Millimeters (mm)"
                isActive={units.precip === "mm"}
                onClick={() => changeUnit("precip", "mm")}
              />
              <UnitOption
                label="Inches (in)"
                isActive={units.precip === "in"}
                onClick={() => changeUnit("precip", "in")}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
