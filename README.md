# Weather Dashboard

A modern weather dashboard with glassmorphism UI, built with React, Vite, Tailwind CSS, and the [Weatherstack API](https://weatherstack.com/documentation).

## Features

- **Real-time weather** – Temperature, humidity, wind, conditions, location, and weather icon
- **Historical weather** – Past 7 days in a line chart (requires Standard plan or higher)
- **7-day forecast** – Daily min/max temps in cards and a chart (requires Professional plan or higher)
- **City search** – Autocomplete search (Standard plan or higher; free plan can still search by typing and pressing Enter)
- **Caching** – API responses cached in `localStorage` for 10 minutes
- **Responsive** – Works on desktop and mobile

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure API key**

   Copy `.env.example` to `.env` and set your Weatherstack API key:

   ```bash
   cp .env.example .env
   ```

   Edit `.env`:

   ```
   VITE_WEATHER_API_KEY=your_weatherstack_api_key_here
   ```

   Get a key at [weatherstack.com](https://weatherstack.com).

3. **Run the app**

   ```bash
   npm run dev
   ```

   Open the URL shown in the terminal (e.g. `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview   # preview production build
```

## Tech Stack

- **React** (with hooks)
- **Vite**
- **Tailwind CSS**
- **Axios** (API client)
- **Chart.js** + **react-chartjs-2** (historical and forecast charts)

## Project Structure

```
src/
├── components/     # Reusable UI (GlassCard, Loader, SearchBar, charts, weather)
├── pages/          # Dashboard page
├── services/       # Weatherstack API (api.js)
├── hooks/          # useWeather, useAutocomplete, useHistoricalWeather, useForecast
├── utils/          # cache, constants, date helpers
├── styles/         # Global CSS (Tailwind + glassmorphism)
├── App.jsx
└── main.jsx
```

## API Notes

- **Free plan**: Current weather only. Historical and forecast sections will show a message that a paid plan may be required.
- **Standard plan**: Adds historical weather and autocomplete.
- **Professional plan**: Adds 7-day forecast.

Documentation: [Weatherstack API](https://weatherstack.com/documentation)
