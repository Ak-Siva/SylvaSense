<div align="center">

# SylvaSense

### Forest Intelligence from Earth Observation

**Automated tree analysis, satellite-based forest monitoring, and aboveground biomass insights.**

[![Deploy to GitHub Pages](https://github.com/Ak-Siva/SylvaSense/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Ak-Siva/SylvaSense/actions/workflows/deploy-pages.yml)
[![Frontend CI](https://github.com/Ak-Siva/SylvaSense/actions/workflows/ci.yml/badge.svg)](https://github.com/Ak-Siva/SylvaSense/actions/workflows/ci.yml)

[Live application](https://ak-siva.github.io/SylvaSense/) · [Source code](https://github.com/Ak-Siva/SylvaSense) · [Report an issue](https://github.com/Ak-Siva/SylvaSense/issues)

</div>

---

## Overview

SylvaSense is a forest-monitoring platform that brings satellite Earth observation and AI-assisted image analysis into one workspace. It is designed to help users explore forest conditions, inspect satellite-derived spectral information, analyze tree cover, monitor changes, and estimate aboveground biomass (AGB).

The application combines a React web interface with a FastAPI Earth Engine service and a separately configured image-analysis service. Satellite products and analysis results depend on the selected region, date range, data availability, and configured service credentials.

## Core capabilities

| Module | Purpose |
|---|---|
| **Image Analysis** | Submit supported imagery to the configured AI analysis service for tree/canopy analysis. |
| **Satellite Intelligence** | Explore Sentinel-1 SAR and Sentinel-2 optical information and derived spectral layers. |
| **Change Detection** | Compare forest conditions across selected time periods where supported by the backend. |
| **AGB Forecast** | Explore aboveground biomass estimates and trend-based projections. |
| **GEDI integration** | Use GEDI L4A data products for biomass-related analysis where coverage and observations are available. |

> **Scientific note:** Satellite-derived estimates and model outputs are not ground truth. Their accuracy depends on imagery quality, spatial resolution, model assumptions, reference data, and validation. Treat forecasts as analytical estimates, not guaranteed future outcomes.

## Technology stack

**Frontend**
- React 18
- Vite 6
- Leaflet and React-Leaflet
- Recharts
- Lucide React

**Backend and geospatial processing**
- Python and FastAPI
- Google Earth Engine Python API
- NumPy and pandas
- GeoPandas, Shapely, Rasterio, Folium
- scikit-learn and scikit-image

**Earth observation data referenced by the backend**
- Sentinel-2 Surface Reflectance
- Sentinel-1 GRD
- GEDI L4A monthly products

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the component diagram, service responsibilities, data flow, and deployment notes.

At a high level:

1. The React application collects user inputs and displays maps, analysis status, and results.
2. The Earth Engine FastAPI service retrieves and processes supported satellite datasets.
3. Image-analysis requests are sent to a separately configured AI service.
4. Results are returned to the frontend for visualization.

## Repository layout

```text
SylvaSense/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── docs/
│   └── ARCHITECTURE.md
├── sylvasense-new-frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── sylvasense-new-backend/
│   ├── api_server.py
│   ├── agb_forecasting.py
│   ├── spectral_layers.py
│   ├── lidar_gedi.py
│   └── requirements.txt
├── CONTRIBUTING.md
├── SECURITY.md
└── README.md
```

The separately configured image-analysis service is not assumed to be included in the folders above; configure its URL independently.

## Getting started

### Prerequisites

- Node.js 20 or later and npm
- Python 3.10 or later (use a compatible environment for the pinned geospatial dependencies)
- A Google Earth Engine-enabled Google Cloud project and service account for live satellite operations
- Access to the image-analysis service for image-analysis features

### 1. Clone the repository

```bash
git clone https://github.com/Ak-Siva/SylvaSense.git
cd SylvaSense
```

### 2. Run the frontend

```bash
cd sylvasense-new-frontend
npm ci
```

Create a local `.env.local` file from the example:

```bash
cp .env.example .env.local
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env.local
```

Set the service URLs in `.env.local`:

- `VITE_API_BASE_URL`: FastAPI Earth Engine backend URL (local default: `http://localhost:8001`)
- `VITE_AI_API_BASE_URL`: image-analysis service URL (local default: `http://localhost:8002`)

Start the development server:

```bash
npm run dev
```

Vite prints the local URL in the terminal (normally http://localhost:5173).

### 3. Run the Earth Engine backend

In a second terminal:

```bash
cd sylvasense-new-backend
python -m venv .venv
```

Activate the environment:

```powershell
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
```

```bash
# macOS / Linux
source .venv/bin/activate
```

Install dependencies and configure environment variables:

```bash
pip install -r requirements.txt
```

Create a local environment file using the documented variable names in `.env.example`. Provide your Earth Engine project ID and service-account JSON securely through environment variables. Do not commit credentials.

Start the API:

```bash
uvicorn api_server:app --reload --host 0.0.0.0 --port 8001
```

The API documentation is normally available at http://localhost:8001/docs when the service is running.

### 4. Configure the image-analysis service

Image analysis uses a separate service URL configured through `VITE_AI_API_BASE_URL`. The frontend currently defaults to `http://localhost:8002` for local development. Start and configure the compatible AI service separately before using image-analysis workflows.

## Configuration reference

| Variable | Used by | Description |
|---|---|---|
| `VITE_API_BASE_URL` | Frontend | Base URL of the FastAPI Earth Engine backend. |
| `VITE_AI_API_BASE_URL` | Frontend | Base URL of the image-analysis service. |
| `GEE_PROJECT` | Earth Engine backend | Google Cloud project registered for Earth Engine. |
| `GEE_SERVICE_ACCOUNT_JSON` | Earth Engine backend | Service-account JSON supplied as a secure environment variable. |

Only variables prefixed with `VITE_` are exposed to browser code. Never put private keys, service-account JSON, API secrets, or other credentials in frontend environment variables.

## Deployment

### Frontend — GitHub Pages

The repository includes a GitHub Actions workflow at `.github/workflows/deploy-pages.yml`. It builds the Vite application and publishes the generated `dist` directory to the `gh-pages` branch when frontend files or the deployment workflow change on `main`.

Repository settings should use **GitHub Pages → Deploy from a branch → gh-pages → /(root)** if using this publishing workflow. Check the Actions run and Pages settings if a deployment does not appear.

Live site: https://ak-siva.github.io/SylvaSense/

### Backend

The Earth Engine API is configured for deployment as a separate FastAPI service. Set the required environment variables in the hosting provider's secret/environment settings. Do not store service-account credentials in the repository.

The image-analysis service is also configured independently through `VITE_AI_API_BASE_URL`.

## Development checks

Frontend production build:

```bash
cd sylvasense-new-frontend
npm ci
npm run build
```

The GitHub Actions CI workflow runs the frontend production build for pushes and pull requests targeting `main`.

## Data, limitations, and responsible use

- Data availability varies by sensor, date range, cloud cover, region, and product coverage.
- GEDI observations have geographic and temporal coverage limits.
- AGB estimates and projections should be interpreted with their methodology, uncertainty, and validation data.
- Do not use this application as the sole basis for legal, financial, land-management, or environmental compliance decisions.
- Users are responsible for ensuring that uploaded imagery and other data may lawfully be processed.

## Contributing

Contributions, bug reports, and documentation improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Security

Please do not publish credentials, private datasets, or security-sensitive details in issues. See [SECURITY.md](SECURITY.md) for responsible disclosure guidance.

## License

No repository-wide open-source license has been declared yet. Until a license is added by the project owner, all rights remain with the respective copyright holders and reuse should not be assumed to be permitted.
