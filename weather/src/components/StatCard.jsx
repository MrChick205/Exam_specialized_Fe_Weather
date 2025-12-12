import React from "react";

export default function StatCard({ icon, label, value }) {
  return (
    <div className="bg-[#202B3B] rounded-2xl p-4 md:p-5 flex flex-col justify-between h-28 md:h-32 border border-white/5 hover:border-white/10 transition">
      <div className="flex items-center gap-2 text-gray-400 text-xs md:text-sm font-bold uppercase tracking-wider">
        {icon} <span className="ml-1">{label}</span>
      </div>
      <span
        className={`text-2xl md:text-3xl font-bold text-white mt-2 ${
          value === "—" ? "opacity-50" : ""
        }`}
      >
        {value}
      </span>
    </div>
  );
}
