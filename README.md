# 🌦️ Weather Dashboard BD

A live weather dashboard for Bangladesh cities. Search any city or tap a quick chip (Dhaka, Chattogram, Sylhet…), see current conditions and a 7-day forecast. Uses the free [Open-Meteo](https://open-meteo.com/) API — no API key required.

## ✨ Features

- Current weather: temperature, feels-like, humidity, wind speed, rain chance
- 7-day forecast cards with weather icons and high/low temperatures
- Quick-select chips for 10 major Bangladesh cities
- City search with Bangladesh-preferred geocoding results
- Graceful error message if the city is not found or the network fails
- Responsive glassy UI

## 🛠️ Tech Stack

- HTML5, CSS3
- Vanilla JavaScript (fetch API, async/await)
- Open-Meteo Geocoding + Forecast APIs

## 🚀 How to Run

Open `index.html` in a browser (internet required for live weather), or serve it:

```bash
npx serve .
```

Dhaka loads automatically on start.

## 📁 Folder Structure

```
weather-dashboard-bd/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── LICENSE
└── README.md
```

## 👨‍💻 Author

**Md Rabbi Rayhan** — Flutter App Developer & CSE student, Bangladesh

## 📄 License

MIT
