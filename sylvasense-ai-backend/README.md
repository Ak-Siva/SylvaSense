# SylvaSense AI Backend

FastAPI service for AI-assisted tree detection and image analysis. This service is deployed separately from the Earth Engine API.

## Responsibilities

- DeepForest-based tree detection.
- Tree-crown metrics and image-derived crown segmentation.
- Per-tree biomass estimation using the configured empirical methods.
- Asynchronous image-analysis job submission and progress reporting.

## Run locally

Create and activate a Python virtual environment:

```bash
python -m venv .venv
pip install -r requirements.txt
```

Start the API from this directory:

```bash
uvicorn api_server:app --reload --host 0.0.0.0 --port 8002
```

Open `http://localhost:8002/docs` for interactive API documentation.

DeepForest and its machine-learning dependencies can be resource-intensive. Use a compatible Python, PyTorch, and DeepForest environment; the exact package compatibility should be verified before changing dependency versions.

## Main endpoints

| Endpoint | Purpose |
|---|---|
| `GET /` | Service information. |
| `GET /health` | Health check. |
| `GET /api/status` | Model/service status. |
| `POST /api/image-analyze` | Submit an image for analysis (multipart field: `file`). |
| `GET /api/image-analysis-progress/{job_id}` | Read job progress and result. |
| `POST /api/tree-detection` | Tree-detection endpoint alias. |

See the live OpenAPI documentation for the current request and response schemas.

## Deployment

Render deploys this service from the `sylvasense-ai-backend/` root directory. The configured start command is:

```bash
python -m uvicorn api_server:app --host 0.0.0.0 --port $PORT --log-level info
```

Public service URL:

`https://sylvasense-3gda.onrender.com`

The frontend must use this URL as `VITE_AI_API_BASE_URL`. Configure that value as a GitHub Actions repository variable for the GitHub Pages build. The URL is public configuration, not a secret.

## Important limitations

- Image-analysis jobs are currently stored in process memory. A restart clears job records; multiple instances do not share them. A durable shared job store/queue is recommended before scaling.
- Upload validation and resource limits should be reviewed before accepting untrusted or high-volume public uploads.
- Crown segmentation and biomass estimates are model- and assumption-dependent. They must not be described as field-validated unless independent validation has been completed.
- Estimates derived from coarse satellite pixels should not be represented as reliable individual-tree measurements.

## Security

Do not commit credentials, private datasets, or local environment files. Restrict CORS to trusted frontend origins before production use, and apply upload limits, timeouts, and rate limiting.
