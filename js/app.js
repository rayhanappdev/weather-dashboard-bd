"use strict";

/* Weather Dashboard BD — Open-Meteo geocoding + forecast (no API key needed). */

const BD_CITIES = ["Dhaka", "Chattogram", "Khulna", "Rajshahi", "Sylhet",
                   "Barishal", "Rangpur", "Mymensingh", "Cumilla", "Narayanganj"];

const WEATHER_CODES = {
  0: ["☀️", "Clear sky"], 1: ["🌤️", "Mainly clear"], 2: ["⛅", "Partly cloudy"],
  3: ["☁️", "Overcast"], 45: ["🌫️", "Fog"], 48: ["🌫️", "Rime fog"],
  51: ["🌦️", "Light drizzle"], 53: ["🌦️", "Drizzle"], 55: ["🌦️", "Dense drizzle"],
  61: ["🌧️", "Light rain"], 63: ["🌧️", "Rain"], 65: ["🌧️", "Heavy rain"],
  80: ["🌦️", "Rain showers"], 81: ["🌧️", "Rain showers"], 82: ["⛈️", "Violent showers"],
  95: ["⛈️", "Thunderstorm"], 96: ["⛈️", "Thunderstorm with hail"], 99: ["⛈️", "Thunderstorm with hail"],
};
const describe = (code) => WEATHER_CODES[code] || ["🌡️", "Unknown"];
const $ = (id) => document.getElementById(id);

async function geocode(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Location search failed");
  const data = await res.json();
  if (!data.results || !data.results.length) throw new Error(`City "${city}" not found`);
  // Prefer a Bangladesh result when several cities share the name.
  return data.results.find((r) => r.country_code === "BD") || data.results[0];
}

async function forecast(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat, longitude: lon, timezone: "auto",
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    forecast_days: "7",
  });
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
  if (!res.ok) throw new Error("Weather service unavailable");
  return res.json();
}

function render(place, data) {
  const cur = data.current;
  const [icon, label] = describe(cur.weather_code);
  $("placeName").textContent = `${place.name}${place.admin1 ? ", " + place.admin1 : ""}, ${place.country || ""}`;
  $("condition").textContent = `${icon} ${label}`;
  $("temp").textContent = `${Math.round(cur.temperature_2m)}°C`;
  $("feels").textContent = `${Math.round(cur.apparent_temperature)}°C`;
  $("humidity").textContent = `${cur.relative_humidity_2m}%`;
  $("wind").textContent = `${Math.round(cur.wind_speed_10m)} km/h`;
  $("rain").textContent = `${data.daily.precipitation_probability_max[0] ?? "—"}%`;
  $("updated").textContent = `Updated ${new Date(cur.time).toLocaleString()}`;
  $("current").hidden = false;

  $("forecast").innerHTML = data.daily.time.map((date, i) => {
    const [dIcon, dLabel] = describe(data.daily.weather_code[i]);
    const day = new Date(date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
    return `<div class="day" title="${dLabel}">
      <div class="icon">${dIcon}</div>
      <div class="name">${i === 0 ? "Today" : day}</div>
      <div class="range"><b>${Math.round(data.daily.temperature_2m_max[i])}°</b> / <span>${Math.round(data.daily.temperature_2m_min[i])}°</span></div>
      <small>💧 ${data.daily.precipitation_probability_max[i] ?? "—"}%</small>
    </div>`;
  }).join("");
  $("forecastPanel").hidden = false;
}

async function loadCity(city) {
  $("status").textContent = "";
  try {
    const place = await geocode(city);
    const data = await forecast(place.latitude, place.longitude);
    render(place, data);
  } catch (err) {
    $("status").textContent = `⚠️ ${err.message}. Check your internet connection and try again.`;
  }
}

$("cityChips").innerHTML = BD_CITIES.map((c) => `<button type="button" class="chip">${c}</button>`).join("");
document.querySelectorAll(".chip").forEach((chip) =>
  chip.addEventListener("click", () => { $("cityInput").value = chip.textContent; loadCity(chip.textContent); }));

$("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const city = $("cityInput").value.trim();
  if (city) loadCity(city);
});

loadCity("Dhaka");
