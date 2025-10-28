from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv

from .database import init_db
from .api import episodes, checkins, users, auth

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan events for startup and shutdown"""
    # Startup
    await init_db()
    yield
    # Shutdown
    pass


app = FastAPI(
    title=os.getenv("PROJECT_NAME", "AURA - Emotional Wellness API"),
    version="0.1.0",
    description="Privacy-first emotional wellness tracking API",
    lifespan=lifespan,
)

# CORS middleware
allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:8081").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Health check
@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "aura-api"}


# API routes
API_PREFIX = os.getenv("API_V0_PREFIX", "/v0")

# Include routers (we'll create these next)
# app.include_router(auth.router, prefix=f"{API_PREFIX}/auth", tags=["Authentication"])
# app.include_router(users.router, prefix=f"{API_PREFIX}/users", tags=["Users"])
# app.include_router(episodes.router, prefix=f"{API_PREFIX}/episodes", tags=["Episodes"])
# app.include_router(checkins.router, prefix=f"{API_PREFIX}/checkins", tags=["Check-ins"])


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=os.getenv("DEBUG", "True") == "True",
    )
