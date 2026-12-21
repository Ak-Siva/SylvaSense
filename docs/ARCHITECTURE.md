# SylvaSense Architecture

## System context

SylvaSense is organized as a browser-based React application backed by independently deployed services. The frontend is configured with two service base URLs:

- `VITE_API_BASE_URL`: Earth Engine FastAPI service.
- `VITE_AI_API_BASE_URL`: image-analysis service.

The frontend's current local defaults are ports 8001 and 8002 respectively. Production URLs should be supplied through the frontend build environment.

## Component diagram

```mermaid
flowchart LR
    U[User] --> FE[React + Vite frontend]
    FE -->|Satellite, spectral, GEDI, AGB requests| API[FastAPI Earth Engine API]
    API --> GEE[Google Earth Engine]
    GEE --> S2[Sentinel-2]
    GEE --> S1[Sentinel-1]
    GEE --> GEDI[GEDI L4A]
    FE -->|Image analysis jobs and progress polling| AI[Separate image-analysis API]
    API --> FE
    AI --> FE
    FE --> MAP[Maps, charts and result views]
```

## Frontend

The frontend is a React single-page application built with Vite. The application shell manages navigation and shared analysis state. Feature pages include dashboard, image analysis, satellite intelligence, change detection, and AGB forecasting.

The API client is in `sylvasense-new-frontend/src/services/api.js`. It reads the service URLs from Vite environment variables and provides request helpers for JSON and multipart file uploads. Image-analysis progress is polled from the configured AI service.

## Earth Engine API

The FastAPI application entry point is `sylvasense-new-backend/api_server.py`. It initializes Earth Engine using:

- `GEE_PROJECT`
- `GEE_SERVICE_ACCOUNT_JSON`

Related processing modules include:

| Module | Responsibility |
|---|---|
| `spectral_layers.py` | Sentinel-1/Sentinel-2 composites and map layers. |
| `lidar_gedi.py` | GEDI L4A data access and coverage/observation validation. |
| `agb_forecasting.py` | Historical AGB trend calculations and projections. |

The backend uses NumPy, pandas, GeoPandas, Shapely, Rasterio, Folium, and Earth Engine libraries for geospatial processing and serialization.

## Image-analysis service

Image analysis is addressed through `VITE_AI_API_BASE_URL`, which currently defaults to `http://localhost:8002` in the frontend API client. The frontend submits an image-analysis request, receives a job identifier, and polls for progress and the final result.

This service is independently configured; its deployment URL and credentials must be managed separately. Do not assume it is hosted at the same URL as the Earth Engine API.

## Typical request flows

### Satellite analysis

1. The user selects a location and time range in the frontend.
2. The frontend sends the request to the FastAPI service.
3. The API authenticates to Earth Engine using server-side credentials.
4. Earth Engine filters the relevant satellite collections and computes requested layers or statistics.
5. The API serializes the response and returns it to the frontend.
6. The frontend renders the returned data in maps, charts, and result panels.

### Image analysis

1. The user selects a supported image in the frontend.
2. The frontend sends the file to the configured image-analysis service.
3. The service returns a job identifier.
4. The frontend polls the progress endpoint.
5. On completion, the result is passed to the relevant frontend view.

## Deployment boundaries

- **Frontend:** GitHub Pages, built from `sylvasense-new-frontend`.
- **Earth Engine API:** independently hosted FastAPI service.
- **Image-analysis API:** independently hosted service configured using `VITE_AI_API_BASE_URL`.

The frontend is a static site. Any service URL embedded into a Vite build is public to browser users. Secrets must remain exclusively in backend hosting environment variables.

## Operational considerations

- Restrict backend CORS origins to the actual deployed frontend origins before production use. Avoid wildcard origins when credentialed requests are enabled.
- Apply request validation, upload size limits, timeouts, and rate limiting to public API endpoints.
- Avoid logging uploaded file contents, credentials, or personal data.
- Monitor Earth Engine quota, request failures, image-analysis job duration, and service health.
- Document model versions, training/reference datasets, spatial resolution, uncertainty, and validation methodology before presenting scientific outputs as validated estimates.
