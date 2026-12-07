"""Cloudflare Python Worker entrypoint for the FastAPI application."""

import os
from workers import asgi

os.environ["OBRACOST_CLOUDFLARE"] = "1"
os.environ["OBRACOST_LOCAL_WORKSPACE"] = "0"
app = __import__("main").app

Default = asgi.entrypoint(app)
