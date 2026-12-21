# SylvaSense Architecture

## System overview

SylvaSense is a browser-based forest-monitoring application with three separately deployed components:

1. **Frontend:** React and Vite application published on GitHub Pages.
2. **Earth Engine backend:** FastAPI service for satellite, spectral, GEDI, and related geospatial operations.
3. **AI backend:** FastAPI service for DeepForest-based image analysis, crown metrics, crown segmentation, and per-tree biomass processing.

The frontend communicates with both backend services. Their URLs are configured independently:

- `VITE_API_BASE_URL` — Earth Engine API.
- `VITE_AI_API_BASE_URL` — AI image-analysis API.

For local development, the expected defaults are ports 8001 and 8002. Production builds must receive the public HTTPS service URLs through the build environment.

## Component diagram

```mermaid
flowchart LR
    U[User] --> FE[React + Vite frontend]
    FE -->|Satellite, spectral, GEDI, AGB requests| EE[Earth Engine FastAPI]
    EE --> GEE[Google Earth Engine]
    GEE --> S2[Sentinel-2]
    GEE --> S1[Sentinel-1]
    GEE --> GEDI[GEDI L4A]
    FE -->|Image upload and progress polling| AI[AI FastAPI]
    AI --> DF[DeepForest]
    AI --> CROWN[Crown analysis modules]
    AI --> AGB[Per-tree biomass module]
    EE --> FE
    AI --> FE
    FE --> UI[Maps, charts, and result views]
```

## Frontend

The frontend is a React single-page application built with Vite. It contains the dashboard and feature views for image analysis, satellite intelligence, change detection, AGB forecasting, and project information.

The API client is located at `sylvasense-new-frontend/src/services/api.js`. It reads the two service base URLs from Vite environment variables and provides request helpers for JSON and multipart uploads.

Because Vite embeds `VITE_*` values in the browser bundle, these values are public. They may contain service base URLs, but must never contain secrets or credentials.

## Earth Engine backend

**Source directory:** `sylvasense-new-backend/`  
**Application entry point:** `api_server.py`  
**Deployment:** Render web service

This FastAPI service handles satellite and geospatial workflows and connects to Google Earth Engine using server-side configuration.

Important modules include:

| Module | Responsibility |
|---|---|
| `spectral_layers.py` | Sentinel-1 and Sentinel-2 spectral products and map layers. |
| `lidar_gedi.py` | GEDI L4A data access and observation/coverage handling. |
| `agb_forecasting.py` | Historical AGB trend calculations and projections. |
| `data_fusion.py` | Supporting multi-source data-fusion logic. |
| `validation_report.py` | Validation-report generation utilities. |

Earth Engine configuration is supplied through backend environment variables, including `GEE_PROJECT` and `GEE_SERVICE_ACCOUNT_JSON`. Credentials must remain on the server.

## AI image-analysis backend

**Source directory:** `sylvasense-ai-backend/`  
**Application entry point:** `api_server.py`  
**Deployment:** Render web service

This service is separate from the Earth Engine API. It uses DeepForest for tree detection and includes supporting modules for crown metrics, crown segmentation, and per-tree biomass calculations.

The frontend uses the AI service for these request flows:

- `POST /api/image-analyze` — submit a supported image for analysis.
- `GET /api/image-analysis-progress/{job_id}` — retrieve the progress/result for an analysis job.
- `POST /api/tree-detection` — tree-detection alias.
- `GET /api/status` and `GET /health` — service status/health endpoints.

The API's interactive documentation is available at the service's `/docs` route when enabled.

### Job-state limitation

The current AI API stores job state in process memory. A process restart clears active job records, and multiple service instances do not automatically share that state. A durable shared queue or database-backed job store is a future reliability improvement before scaling this service.

## Request flows

### Satellite analysis

1. The user selects a region, date range, or satellite layer in the frontend.
2. The frontend sends the request to the Earth Engine API.
3. The backend uses its server-side Earth Engine credentials.
4. Earth Engine retrieves and processes the relevant collections.
5. The API serializes the result and returns it to the frontend.
6. The frontend displays supported layers, maps, charts, or statistics.

### Image analysis

1. The user selects a supported image in the frontend.
2. The frontend sends the multipart upload to the AI API.
3. The AI API creates an analysis job and returns its identifier.
4. The frontend polls the progress endpoint.
5. On completion, the frontend displays the returned analysis result.

## Deployment configuration

| Component | Hosting | Public base URL |
|---|---|---|
| Frontend | GitHub Pages | `https://ak-siva.github.io/SylvaSense/` |
| Earth Engine API | Render | `https://sylvasense-backend-kc8t.onrender.com` |
| AI API | Render | `https://sylvasense-3gda.onrender.com` |

The Pages workflow passes the GitHub Actions repository variable `VITE_AI_API_BASE_URL` to the Vite build. Keep it set to the AI service's public HTTPS base URL. The Earth Engine URL is configured separately through `VITE_API_BASE_URL` where required by the frontend build.

## Operational and scientific considerations

- Restrict CORS to the deployed frontend origin(s). The current backend wildcard CORS configuration should be reviewed before production use, especially where credentials are enabled.
- Validate uploaded file content, enforce upload-size limits before fully buffering files, and apply request timeouts and rate limits.
- Replace process-local image-job storage with a durable shared store before enabling multiple instances or relying on jobs surviving restarts.
- Monitor service health, Render deploy status, Earth Engine quotas, API errors, and inference duration.
- Document model versions, input resolution, training/reference data, uncertainty, and field-validation methodology before describing scientific estimates as validated.
- Treat biomass and forecast values as estimates until independently validated against suitable field observations.
