# ATMOS

An interactive weather dashboard for exploring forecasts, comparing cities, and checking weather anywhere on a map.

Built with **React, TypeScript, and Vite**. Weather forecasts and city search are powered by **Open-Meteo**, while the map uses **Leaflet** and **OpenStreetMap**. No API key is required.

## Features

- **Weather dashboard:** current conditions, feels-like temperature, humidity, wind speed, rain probability, sunrise and sunset, hourly forecasts, and a 7-day forecast.
- **City search:** find a city using Open-Meteo Geocoding and choose from up to five results.
- **3-hour rain outlook:** see the highest rain probability over the next three hours.
- **Interactive charts:** explore temperature and rain probability over 12, 24, or 48 hours.
- **City comparison:** view two cities side by side and see their temperature difference.
- **Weather map:** click anywhere on the map to check local weather. Favorite cities appear as markers.
- **Favorite cities:** save cities for quick access. Favorites, the last selected city, and unit preferences are stored in `localStorage`.
- **Device location:** check the weather at your current location with browser permission.
- **Unit preferences:** switch between °C/°F and km/h/mph.
- **Shareable URLs:** share a selected city or city comparison through its URL.

> Device location requires browser permission and a secure context (HTTPS or `localhost`). City search and weather forecasts require an internet connection.

## Tech Stack

| Purpose | Technology |
| --- | --- |
| UI | React, TypeScript, Vite, CSS, Lucide React |
| Server data and caching | TanStack Query |
| Local state and persistence | Zustand |
| API response validation | Zod |
| Routing | React Router |
| Charts | Recharts |
| Map | React Leaflet, Leaflet, OpenStreetMap |
| Weather and geocoding data | Open-Meteo |
| Linting | Oxlint |

## Getting Started

Make sure Node.js and npm are installed.

```bash
git clone https://github.com/fahrypratama17/atmos.git
cd atmos
npm ci
npm run dev
```

Open the local URL shown in your terminal. No `.env` file or API key is needed.

### Available Scripts

```bash
npm run dev      # Start the development server
npm run lint     # Check the code with Oxlint
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build
```

## How to Use

1. Search for a city and select it from the results. Jakarta is the default city on first launch.
2. Open **Dashboard** to view current conditions, forecasts, charts, and the rain outlook.
3. Open **Weather Map** to click a location or select a favorite city marker.
4. Open **Compare cities** to search for a second city or choose one from your favorites.
5. Use the favorite button, unit settings, **My Location**, or **Share city** as needed.

## How It Works

```text
City search / URL / device location / map click
                       ↓
              Selected location (Zustand)
                       ↓
        TanStack Query, keyed by coordinates
                       ↓
             Open-Meteo API → Zod
                       ↓
       Dashboard / charts / map / comparison
```

`WeatherService.ts` fetches city and forecast data and validates API responses with Zod. The `useWeather` hook uses TanStack Query to cache forecasts by coordinates. Zustand manages the selected location, favorite cities, and unit preferences.

When a URL contains a city reference, ATMOS resolves it through Open-Meteo Geocoding and synchronizes the selected city with the current page.

## Project Structure

```text
src/
├── components/   # UI components, charts, map, and search
├── hooks/        # Weather, search, geolocation, URL, and comparison logic
├── layout/       # Shared application layout
├── lib/          # TanStack Query configuration
├── pages/        # Dashboard, map, comparison, and 404 pages
├── schemas/      # Zod validation schemas
├── services/     # Open-Meteo integration
├── stores/       # Zustand state and persistence
├── types/        # TypeScript types
└── utils/        # Unit conversion and forecast helpers
```

## Routes

| Route | Page |
| --- | --- |
| `/` or `/city/:city` | Weather dashboard |
| `/map` | Interactive weather map |
| `/compare` | City comparison |

Named city URLs use Open-Meteo city IDs. For example, `/city/1642911` opens Jakarta. Map and comparison URLs can also include city parameters, such as `/map?city=1642911`.

When deploying ATMOS as a single-page application, configure the hosting provider to serve `index.html` for direct visits to application routes.

## Data Credits

Weather forecasts and geocoding data: [Open-Meteo](https://open-meteo.com/). Map tiles and geographic data: [OpenStreetMap](https://www.openstreetmap.org/copyright).