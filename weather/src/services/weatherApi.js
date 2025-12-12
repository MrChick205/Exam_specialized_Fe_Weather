const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || "";

export async function fetchWeatherByQuery(query, days = 7) {
  if (!API_KEY)
    throw new Error("Missing VITE_WEATHER_API_KEY environment variable");
  const res = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(
      query
    )}&days=${days}&aqi=no&alerts=no`
  );
  if (!res.ok) throw new Error("No search result found!");
  const data = await res.json();
  return data;
}

export async function fetchLocationSuggestions(text) {
  if (!text || text.length < 2) return [];
  if (!API_KEY) return [];
  const res = await fetch(
    `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${encodeURIComponent(
      text
    )}`
  );
  if (!res.ok) return [];
  const data = await res.json();
  return data;
}

export default { fetchWeatherByQuery, fetchLocationSuggestions };
