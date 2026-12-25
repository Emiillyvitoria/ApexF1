from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.sessions import router as sessions_router

app = FastAPI(
    title="ApexF1 API",
    description="Backend da Racing Intelligence Platform (proxy e serviços OpenF1).",
    version="0.1.0",
)

# Permite que o frontend Vite acesse a API localmente
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/health", tags=["Health"])
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "apexf1-api"}


app.include_router(sessions_router)