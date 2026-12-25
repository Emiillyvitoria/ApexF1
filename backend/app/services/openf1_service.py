import httpx

BASE_URL = "https://api.openf1.org/v1"
TIMEOUT_SECONDS = 15.0


class OpenF1ServiceError(Exception):
    """Erro de domínio para falhas ao consultar a OpenF1 API."""


async def fetch_sessions(year: int) -> list[dict]:
    url = f"{BASE_URL}/sessions"
    params = {"year": year}

    try:
        async with httpx.AsyncClient(timeout=TIMEOUT_SECONDS) as client:
            response = await client.get(url, params=params)
            response.raise_for_status()
            data = response.json()
            return data if isinstance(data, list) else []
    except httpx.HTTPError as exc:
        raise OpenF1ServiceError(
            f"Falha ao consultar sessões na OpenF1 API: {exc}"
        ) from exc


async def fetch_drivers_by_session(session_key: int) -> list[dict]:
    url = f"{BASE_URL}/drivers"
    params = {"session_key": session_key}

    try:
        async with httpx.AsyncClient(timeout=TIMEOUT_SECONDS) as client:
            response = await client.get(url, params=params)
            response.raise_for_status()
            data = response.json()
            return data if isinstance(data, list) else []
    except httpx.HTTPError as exc:
        raise OpenF1ServiceError(
            f"Falha ao consultar pilotos na OpenF1 API: {exc}"
        ) from exc