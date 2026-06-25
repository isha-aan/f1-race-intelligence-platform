# F1 Race Intelligence

A premium Formula 1 analytics platform built for strategists, engineers, and business intelligence teams.

## Project Overview

This repository delivers a production-ready F1 Race Intelligence application with a polished React frontend and a Python data pipeline. The platform is designed to answer season-critical questions around driver performance, team efficiency, track intelligence, qualifying impact, and strategy.

## Features

- Dark, premium dashboard UI with glassmorphism and motion.
- Interactive Recharts visualizations for season progression, distribution, and correlation.
- Automated Python pipeline using FastF1 to pull, normalize, and export season datasets.
- CSV and JSON data export for analytics consumption.
- Insight generation for consistency, racecraft, and team performance.

## Screenshots

Add your own screenshots after running the application.

## Architecture

- `src/` - frontend application
- `scripts/` - data pipeline scripts
- `data/` - processed and raw datasets
- `public/` - static assets and dataset for frontend

## Data Pipeline

1. `scripts/fetch_data.py` pulls event, qualifying, race, and pit stop data from FastF1.
2. `scripts/process_data.py` cleans the raw payload, normalizes drivers, teams, and results, and exports structured JSON and CSV datasets.

## Analytics Methodology

- Driver consistency is derived from finish variance, qualifying variance, and DNF penalties.
- Racecraft score combines positions gained, fastest lap performance, and race pace consistency.
- Team efficiency blends points per race, constructor reliability, and pit stop speed.

### Formula overview

- Driver Consistency Score = max(0, 100 - finishVariance * 3 - qualifyingVariance * 1.5 - DNFcount * 5)
- Racecraft Score = max(0, positionsGained * 3 + fastestLaps * 5 + (finishedRaces ? 10 / averageFinish : 0))
- Team Efficiency Score = pointsPerRace * (reliability / 100) * (avgPitStop ? 20 / avgPitStop : 1)

## Folder Structure

- `src/components/` - reusable UI primitives and chart containers
- `src/pages/` - application pages for overview and insights
- `src/services/` - data and analytics logic
- `src/types/` - strong TypeScript models
- `scripts/` - extraction and processing pipeline

## Installation

1. Install Python dependencies:

```bash
"C:/Program Files/Python313/python.exe" -m pip install -r scripts/requirements.txt
```

2. Install JavaScript dependencies:

```bash
npm install
```

## Running Data Scripts

1. Fetch raw F1 data:

```bash
npm run data:fetch -- --year 2025
```

2. Process the raw dataset:

```bash
npm run data:process
```

## Running Frontend

```bash
npm run dev
```

Open the URL printed by Vite to preview the dashboard.

## Deployment

Deploy the app to Vercel by connecting the repo and using the default Vite build settings.

## Future Improvements

- Add driver and team analytics detail pages.
- Integrate heatmap and scatter visualizations for circuit intelligence.
- Surface qualifying correlation metrics and winning strategy breakdowns.
- Add shareable charts and CSV export from the UI.

## Resume Bullet Points

- Built an F1 Race Intelligence platform with React, TypeScript, Vite, Tailwind CSS, and Recharts.
- Designed a production-grade data pipeline with FastF1, Pandas, and Python for season analytics.
- Developed reusable UI components, premium dashboard styling, and responsive motion-driven layouts.
- Exported normalized datasets to CSV and JSON for analytics engineering workflows.
