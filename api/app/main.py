import os
from importlib import import_module

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

try:
    from .calculations import PreviewRequest, PreviewResponse, preview_estimate
    from .settings import load_local_environment
    from .workspaces import router as workspaces_router
except ImportError:  # Cloudflare bundles Python modules at the Worker root.
    from calculations import PreviewRequest, PreviewResponse, preview_estimate
    from settings import load_local_environment
    from workspaces import router as workspaces_router

if os.environ.get("OBRACOST_CLOUDFLARE") != "1":
    load_local_environment()

app = FastAPI(title="ObraCost API", version="0.1.0")
origins = os.environ.get("OBRACOST_WEB_ORIGINS")
if origins is None:
    origins = (
        "*"
        if os.environ.get("OBRACOST_CLOUDFLARE") == "1"
        else "http://localhost:5173,http://127.0.0.1:5173"
    )
app.add_middleware(
    CORSMiddleware,
    allow_origins=[value.strip() for value in origins.split(",") if value.strip()],
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["Authorization", "Content-Type", "apikey"],
)
app.include_router(workspaces_router)
if os.environ.get("OBRACOST_LOCAL_WORKSPACE") == "1":
    if __package__:
        local_router = import_module(".local", package=__package__).router
    else:
        local_router = import_module("local").router
    app.include_router(local_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/v1/estimates/preview", response_model=PreviewResponse)
def preview(request: PreviewRequest) -> PreviewResponse:
    return preview_estimate(request)
