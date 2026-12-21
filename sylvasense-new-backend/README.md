# SylvaSense Earth Engine Backend

FastAPI service for SylvaSense satellite and geospatial workflows. This service is deployed separately from the DeepForest image-analysis API.

## Responsibilities

- Google Earth Engine integration.
- Sentinel-1 and Sentinel-2 satellite data workflows.
- Spectral-layer and forest-change processing.
- GEDI L4A data access and biomass-related analysis.
- AGB trend and forecast support.

## Run locally

Create and activate a Python virtual environment, then install the backend dependencies:

```bash
python -m venv .venv
pip install -r requirements.txt
```

Configure the environment variables listed in [.env.example](.env.example). At minimum, live Earth Engine operations require a valid Earth Engine project and server-side authentication configuration. Never commit service-account credentials.

Start the API from this directory:

```bash
uvicorn api_server:app --reload --host 0.0.0.0 --port 8001
```

Open `http://localhost:8001/docs` for interactive API documentation.

## Deployment

Render deploys this service from the `sylvasense-new-backend/` root directory. Its start command binds Uvicorn to the port supplied by Render.

The public service URL is:

`https://sylvasense-backend-kc8t.onrender.com`

## Related service

Tree detection and image uploads are handled by the separate [SylvaSense AI backend](../sylvasense-ai-backend/README.md). Do not configure this Earth Engine service URL as the AI API URL.

## Security

- Keep Earth Engine credentials in the hosting provider's secret/environment settings.
- Do not commit `.env` files or service-account JSON.
- Restrict CORS to trusted frontend origins before production use.
- Apply request validation, sensible timeouts, and rate limits to public endpoints.
