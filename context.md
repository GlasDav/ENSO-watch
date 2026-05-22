# El Niño Tracker - Developer Context & Architecture

This document serves to get any incoming agent or developer fully up to speed on the El Niño Tracker project, its codebase architecture, dynamic data pipelines, and UI structure.

---

## 🌊 Project Overview & Goals
The **El Niño Tracker** is a high-fidelity web application designed to track the actively developing 2026 El Niño event. The application's goal is to present complex climate science data in an elegant, responsive, and layperson-friendly dashboard. 

The system integrates live atmospheric and marine observations, visualizes comparative multi-agency ensemble forecasts, tracks historical super-class comparisons chronologically, and provides geographical risk indicators.

---

## 🏗️ Architecture & Component Layout

The project is designed as a hybrid single-page application (SPA) with a Node/Express backend serving both static client assets and real-time scraped API endpoints.

```
/
├── dist/                          # Compiled production bundles
├── src/
│   ├── components/
│   │   ├── OverviewDashboard.tsx  # Dynamic dashboard telemetry, collapsible glossary, Gemini chat agent
│   │   ├── ForecastCompare.tsx    # 6-Month multi-agency forecast comparisons & threshold guides
│   │   ├── HistoricalSuper.tsx    # Chronological observed vs projected historical comparisons
│   │   └── RiskAlerts.tsx         # Geographic sectors & risk calendar timeline
│   ├── types.ts                   # Core TypeScript contracts and schemas
│   ├── data.ts                    # Baseline climatology definitions & historical indices
│   ├── main.tsx                   # Client-side entry point
│   ├── App.tsx                    # Shell layout, navigation rail, and live UTC clock
│   └── index.css                  # Tailwinds & glassmorphism styling
├── server.ts                      # Express API server, NOAA crawler, caching layer, Gemini proxy
├── package.json                   # Scripts, bundler triggers, and dependency package listings
└── tsconfig.json                  # Strict TypeScript configuration
```

### 1. Ingestion Engine & Caching Service (`server.ts`)
*   **Active NOAA Crawling:** The Express server acts as a proxy that scrapes official indices directly from the NOAA Climate Prediction Center:
    *   **Sea Surface Temperatures (SST):** Crawled from NOAA's weekly index columns (`/data/indices/wksst9120.for`).
    *   **Southern Oscillation Index (SOI):** Crawled from monthly air pressure anomalies (`/data/indices/soi`).
*   **Adaptive Spacing Parsing:** RegEx spacing patches (e.g. `replace(/(\d)(\-)/g, '$1 $2')`) are utilized to isolate numbers when NOAA files omit spacing between sign columns.
*   **1-Hour Cache:** Responses are served from a memory cache to respect NOAA rate-limiting boundaries.
*   **Graceful Baseline Fallbacks:** If NOAA's servers encounter downtime, the backend catches the error, serves base climatology estimates from `src/data.ts`, and flags `live: false` so that the client stays operational.

### 2. Client Components (`src/components/`)
*   **`OverviewDashboard.tsx`:**
    *   Ingests `/api/el-nino/indices` to render real-time telemetry.
    *   Provides a collapsible **"Plain English Climatology Glossary & Reference Guide"** breaking down indicators (SST, SOI, winds, thermoclines, radiation) and critical thresholds.
    *   Translates atmospheric metric cards with layperson explanations.
    *   Integrates a server-side **Gemini 3.5-Flash Analyst Chat Agent** that allows users to ask localized questions about weather or agricultural impacts.
*   **`ForecastCompare.tsx`:**
    *   Plots the 6-month ensemble projections (NOAA, ECMWF, BOM, JMA) in Recharts.
    *   Displays clean, translated legend buttons (e.g., "US Climate Simulator", "European Ocean Ensemble").
    *   Renders horizontal reference threshold lines at **+1.0°C (Moderate)**, **+1.5°C (Strong)**, and **+2.0°C (Super/Extreme)** anomalies.
    *   Anchors all model paths at Month 1 (May) to converge exactly with the live NOAA observed SST anomaly.
*   **`HistoricalSuper.tsx`:**
    *   Compares the current 2026 development cycle against historic Super El Niños (1982, 1997, 2015, 2023).
    *   **Curve Line Splitting:** Renders the current year index as two overlapping segments to differentiate verified history from forecasts:
        *   `currentYearObserved` (Mar - May): Renders as a **thick, solid white line**.
        *   `currentYearProjected` (May - Oct): Renders as a **thick, dotted white line**.
    *   Appends `(Observed)` and `(Projected)` suffixes in tooltips.
    *   Includes a layperson-friendly deep dive card on the physics and meteorology of a **+2.0°C "Super" class anomaly**.
*   **`RiskAlerts.tsx`:**
    *   Maps detailed risk profiles by region (South America, Australia, North America, Southeast Asia, East Africa).
    *   Provides an interactive risk calendar timeline spanning from May 2026 to February 2027.

---

## 🛠️ Verification & Build Standard

Before submitting pull requests or merging changes:
1.  **TypeScript Diagnostics:** Execute `npx tsc --noEmit` to verify type safety.
2.  **Production Bundles:** Run `npm run build` to verify compiling, minification, and output paths (`dist/` directory).
3.  **Active Dev Server:** Start locally using `npm run dev` or run in the background (dev server starts at `http://localhost:3000`).

All structural refinements are verified and active on production-ready branches!
