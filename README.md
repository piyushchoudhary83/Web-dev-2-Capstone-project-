# EcoAir — Real-Time Air Quality Analytics Dashboard

A production-ready React dashboard for analyzing real-time air quality data for any city globally. Built with a minimalist, cinematic aesthetic featuring OLED dark mode.

## Tech Stack

- **React 18** (Functional Components + Hooks)
- **Vite** (Build tool)
- **React Router v6** (Routing)
- **Tailwind CSS** (Styling)
- **Recharts** (Data visualization)
- **Context API** (State management)
- **Fetch API** (HTTP requests)

## Features

- 🔍 **Global city search** with debouncing (500ms)
- 🌑 **OLED dark mode** toggle with localStorage persistence
- 📊 **Bar + Area charts** via Recharts (PM2.5, PM10, CO)
- ♻️ **Auto-refresh** every 5 minutes with visual countdown
- ⚡ **Data caching** via Context API
- 🛡️ **Error boundary** for graceful crash recovery
- 🌐 **Dynamic routing** `/city/:name`

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Extract the zip and enter the project folder
cd ecoair-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── common/         # ErrorBoundary, LoadingSpinner, ThemeToggle, SearchBar
│   ├── layout/         # Header, Footer, LayoutWrapper
│   └── dashboard/      # AirQualityCard, PollutantChart, CityInfoSection, DashboardView
├── context/            # ThemeContext, DataContext, SearchContext
├── hooks/              # useDebounce, useAirQuality, useAutoRefresh
├── pages/              # Dashboard, CityAnalysis
└── utils/              # api.js, constants.js
```

## Deployment to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy (follow the prompts)
vercel --prod
```

### Option 2: GitHub + Vercel Dashboard

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Vite — click **Deploy**

> No environment variables needed — the API key is hardcoded.

## API

Data is sourced from [WeatherAPI](https://www.weatherapi.com/).

Endpoint: `https://api.weatherapi.com/v1/current.json?key=...&q={city}&aqi=yes`

Pollutants displayed: **PM2.5**, **PM10**, **CO** (sorted by concentration, highest first).

## Color Palette

| Mode | Background | Text | Accent |
|------|-----------|------|--------|
| Light | `#FFFFFF` | `#1A1A1A` | `#3B82F6` |
| Dark (OLED) | `#000000` | `#F5F5F5` | `#60A5FA` |
