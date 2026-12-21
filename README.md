<div align="center">

# SylvaSense

### Forest Intelligence from Earth Observation

**AI-assisted tree detection, satellite forest monitoring, and aboveground biomass analysis.**

[![Deploy to GitHub Pages](https://github.com/Ak-Siva/SylvaSense/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Ak-Siva/SylvaSense/actions/workflows/deploy-pages.yml)
[![Frontend CI](https://github.com/Ak-Siva/SylvaSense/actions/workflows/ci.yml/badge.svg)](https://github.com/Ak-Siva/SylvaSense/actions/workflows/ci.yml)

[Live application](https://ak-siva.github.io/SylvaSense/) · [Source code](https://github.com/Ak-Siva/SylvaSense) · [Report an issue](https://github.com/Ak-Siva/SylvaSense/issues)

</div>

---

## Overview

SylvaSense is a forest-intelligence platform that combines satellite Earth observation, geospatial processing, and AI-assisted image analysis. It is designed to help users explore forest conditions, inspect satellite-derived spectral information, detect trees in supported imagery, monitor changes, and estimate aboveground biomass (AGB).

The system has three independently deployed parts: a React frontend, a FastAPI Earth Engine backend, and a separate FastAPI AI backend. Keeping these services separate allows satellite-data processing and image inference to be deployed and scaled independently.

## Core capabilities

| Module | Purpose |
|---|---|
| **Image Analysis** | Submit supported imagery to the AI service for DeepForest-based tree detection and related crown analysis. |
| **Satellite Intelligence** | Explore Sentinel-1 SAR and Sentinel-2 optical information and derived spectral layers. |
| **Change Detection** | Compare forest conditions across selected time periods where supported by the backend. |
| **AGB Forecast** | Explore aboveground biomass estimates and historical-trend projections. |
| **GEDI integration** | Use GEDI L4A observations for biomass-related analysis where coverage and observations are available. |

> **Scientific note:** Outputs are estimates, not ground truth. Tree detection, crown measurements, biomass calculations, and projections require appropriate spatial, regional, and field-data validation before operational or scientific conclusions are drawn. Sentinel-2 10 m imagery should not be interpreted as reliably resolving individual tree crowns.

## System architecture

```mermaid
flowchart LR
    U[User] --> FE[React + Vite frontend]
    FE --> EE[Earth Engine FastAPI]
    EE --> GEE[Google Earth Engine]
    GEE --> S2[Sentinel-2]
    GEE --> S1[Sentinel-1]
    GEE --> GEDI[GEDI L4A]
    FE --> AI[AI FastAPI service]
    AI --> DF[DeepForest]
    AI --> C[Crown and biomass modules]
    EE --> FE
    AI --> FE
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for service responsibilities, request flows, and deployment details.

## Technology stack

**Frontend**
- React 18 and Vite 6
- Leaflet and React-Leaflet
- Recharts and Lucide React

**Backend and geospatial processing**
- Python and FastAPI
- Google Earth Engine Python API
- NumPy, pandas, GeoPandas, Shapely, and Rasterio
- scikit-learn and scikit-image
- DeepForest for AI-assisted tree detection

**Earth observation datasets**
- Sentinel-2 Surface Reflectance
- Sentinel-1 GRD
- GEDI L4A products

## Repository structure

```text
SylvaSense/
├── .github/
│   └── workflows/
├── docs/
│   └── ARCHITECTURE.md
├── sylvasense-new-frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── sylvasense-new-backend/       # Earth Engine and satellite API
│   ├── api_server.py
│   ├── spectral_layers.py
│   ├── lidar_gedi.py
│   ├── agb_forecasting.py
│   └── requirements.txt
├── sylvasense-ai-backend/        # DeepForest image-analysis API
│   ├── api_server.py
│   ├── tree_detection.py
│   ├── crown_segmentation.py
│   ├── biomass.py
│   └── requirements.txt
├── CONTRIBUTING.md
├── SECURITY.md
└── README.md
```

## Getting started

### Prerequisites

- Node.js 20 or later and npm
- Python 3.10 or later
- A Google Earth Engine-enabled Google Cloud project for live satellite operations
- Sufficient memory and a compatible CPU PyTorch/DeepForest environment for local AI inference

### 1. Clone the repository

```bash
git clone https://github.com/Ak-Siva/SylvaSense.git
cd SylvaSense
```

### 2. Start the frontend

```bash
cd sylvasense-new-frontend
npm ci
```

Copy `.env.example` to `.env.local` and configure:

- `VITE_API_BASE_URL`: Earth Engine API base URL (local development default: `http://localhost:8001`).
- `VITE_AI_API_BASE_URL`: AI API base URL (local development default: `http://localhost:8002`).

Then run:

```bash
npm run dev
```

### 3. Start the Earth Engine backend

In a separate terminal:

```bash
cd sylvasense-new-backend
python -m venv .venv
```

Activate the virtual environment, install dependencies, and configure the variables documented in [sylvasense-new-backend/.env.example](sylvasense-new-backend/.env.example):

```bash
pip install -r requirements.txt
uvicorn api_server:app --reload --host 0.0.0.0 --port 8001
```

The interactive API documentation is available at `http://localhost:8001/docs` while the service is running. Earth Engine credentials must remain on the backend and must never be committed.

### 4. Start the AI backend (optional for local development)

In another terminal:

```bash
cd sylvasense-ai-backend
python -m venv .venv
```

Activate the environment, install the compatible dependencies from `requirements.txt`, and start the service:

```bash
pip install -r requirements.txt
uvicorn api_server:app --reload --host 0.0.0.0 --port 8002
```

DeepForest and PyTorch can require substantial memory and compatible package versions. For deployment, use the service's configured build and start commands rather than assuming the local environment is identical.

## Configuration reference

| Variable | Used by | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | Frontend | Earth Engine backend base URL. |
| `VITE_AI_API_BASE_URL` | Frontend | AI image-analysis backend base URL. |
| `GEE_PROJECT` | Earth Engine backend | Google Cloud project registered for Earth Engine. |
| `GEE_SERVICE_ACCOUNT_JSON` | Earth Engine backend | Service-account JSON supplied securely at runtime. |

Only `VITE_*` variables are embedded in the browser build and are therefore public. Never place service-account credentials, private keys, or API secrets in frontend variables.

## Deployment

| Component | Hosting | Service |
|---|---|---|
| Frontend | GitHub Pages | [Live application](https://ak-siva.github.io/SylvaSense/) |
| Earth Engine API | Render | [Backend service](https://sylvasense-backend-kc8t.onrender.com) |
| AI image-analysis API | Render | [AI service](https://sylvasense-3gda.onrender.com) |

The GitHub Pages workflow builds the Vite app and publishes `sylvasense-new-frontend/dist` to the `gh-pages` branch. Configure the repository Actions variable `VITE_AI_API_BASE_URL` with the public HTTPS URL of the AI service. The workflow passes this value into the frontend build.

Backend secrets belong in the hosting provider's environment settings. Do not commit credentials or paste them into issue reports.

## Development checks

Run a production frontend build before submitting frontend changes:

```bash
cd sylvasense-new-frontend
npm ci
npm run build
```

The repository's CI workflow runs the frontend production build for pushes and pull requests targeting `main`.

## Limitations and responsible use

- Satellite data availability varies by sensor, date range, cloud conditions, region, and product coverage.
- GEDI observations have spatial and temporal coverage limits.
- Tree detection and crown segmentation performance depend on imagery quality, resolution, canopy overlap, and vegetation conditions.
- Biomass equations and trend projections require independent field validation and uncertainty reporting.
- The application should not be the sole basis for regulatory, financial, land-management, or environmental-compliance decisions.
- Users are responsible for ensuring that uploaded imagery and other data may lawfully be processed.

## Contributing

Bug reports, documentation improvements, and code contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Security

Do not publish credentials, private datasets, or security-sensitive details in issues. See [SECURITY.md](SECURITY.md) for responsible disclosure guidance.

## License

No repository-wide open-source license has been declared. Until a license is added, reuse and redistribution permissions should not be assumed.
