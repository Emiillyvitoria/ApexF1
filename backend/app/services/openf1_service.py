import time
from typing import Any

import httpx

BASE_URL = "https://api.openf1.org/v1"
TIMEOUT_SECONDS = 30.0
HEADERS = {"User-Agent": "ApexF1/0.1"}

# Cache simples em memória: { "chave": (timestamp_expiracao, dados) }
_cache: dict[str, tuple[float, list[dict[str, Any]]]] = {}

SESSIONS_TTL = 600
DRIVERS_TTL = 600
RESULTS_TTL = 300


class OpenF1ServiceError(Exception):
    """Erro levantado quando a comunicação com a OpenF1 API falha."""


def _get_from_cache(key: str) -> list[dict[str, Any]] | None:
    entry = _cache.get(key)
    if entry is None:
        return None

    expires_at, data = entry
    if time.monotonic() > expires_at:
        _cache.pop(key, None)
        return None

    return data


def _set_cache(key: str, data: list[dict[str, Any]], ttl_seconds: int) -> None:
    _cache[key] = (time.monotonic() + ttl_seconds, data)


async def fetch_sessions(year: int) -> list[dict]:
    cache_key = f"sessions:{year}"
    cached = _get_from_cache(cache_key)
    if cached is not None:
        return cached

    url = f"{BASE_URL}/sessions"
    params = {"year": year}

    try:
        async with httpx.AsyncClient(timeout=TIMEOUT_SECONDS) as client:
            response = await client.get(url, params=params, headers=HEADERS)
            response.raise_for_status()
            data = response.json()
            if isinstance(data, list):
                _set_cache(cache_key, data, SESSIONS_TTL)
                return data
            return []
    except httpx.HTTPError as exc:
        raise OpenF1ServiceError(
            f"Falha ao consultar sessões na OpenF1 API: {exc}"
        ) from exc


async def fetch_drivers_by_session(session_key: int) -> list[dict]:
    cache_key = f"drivers:{session_key}"
    cached = _get_from_cache(cache_key)
    if cached is not None:
        return cached

    url = f"{BASE_URL}/drivers"
    params = {"session_key": session_key}

    try:
        async with httpx.AsyncClient(timeout=TIMEOUT_SECONDS) as client:
            response = await client.get(url, params=params, headers=HEADERS)
            response.raise_for_status()
            data = response.json()
            if isinstance(data, list):
                _set_cache(cache_key, data, DRIVERS_TTL)
                return data
            return []
    except httpx.HTTPError as exc:
        raise OpenF1ServiceError(
            f"Falha ao consultar pilotos na OpenF1 API: {exc}"
        ) from exc


async def fetch_session_results(session_key: int) -> list[dict]:
    cache_key = f"results:{session_key}"
    cached = _get_from_cache(cache_key)
    if cached is not None:
        return cached

    url = f"{BASE_URL}/position"
    params = {"session_key": session_key}

    try:
        async with httpx.AsyncClient(timeout=TIMEOUT_SECONDS) as client:
            response = await client.get(url, params=params, headers=HEADERS)
            response.raise_for_status()
            data = response.json()
            if not isinstance(data, list):
                return []

            latest_by_driver: dict[int, dict] = {}
            for entry in data:
                driver_num = entry.get("driver_number")
                entry_date = entry.get("date", "")
                if driver_num is None or entry.get("position") is None:
                    continue

                prev = latest_by_driver.get(driver_num)
                if prev is None or entry_date >= prev.get("date", ""):
                    latest_by_driver[driver_num] = {
                        "driver_number": driver_num,
                        "position": entry["position"],
                        "date": entry_date,
                    }

            results = list(latest_by_driver.values())
            results.sort(key=lambda r: r["position"])
            _set_cache(cache_key, results, RESULTS_TTL)
            return results
    except httpx.HTTPError as exc:
        raise OpenF1ServiceError(
            f"Falha ao consultar classificação na OpenF1 API: {exc}"
        ) from exc


async def fetch_session_weather(session_key: int) -> list[dict]:
    cache_key = f"weather:{session_key}"
    cached = _get_from_cache(cache_key)
    if cached is not None:
        return cached

    url = f"{BASE_URL}/weather"
    params = {"session_key": session_key}

    try:
        async with httpx.AsyncClient(timeout=TIMEOUT_SECONDS) as client:
            response = await client.get(url, params=params, headers=HEADERS)
            response.raise_for_status()
            data = response.json()
            if not isinstance(data, list) or len(data) == 0:
                return []

            latest = [data[-1]]
            _set_cache(cache_key, latest, RESULTS_TTL)
            return latest
    except httpx.HTTPError as exc:
        raise OpenF1ServiceError(
            f"Falha ao consultar clima na OpenF1 API: {exc}"
        ) from exc


async def fetch_session_pit_stops(session_key: int) -> list[dict]:
    cache_key = f"pit:{session_key}"
    cached = _get_from_cache(cache_key)
    if cached is not None:
        return cached

    url = f"{BASE_URL}/pit"
    params = {"session_key": session_key}

    try:
        async with httpx.AsyncClient(timeout=TIMEOUT_SECONDS) as client:
            response = await client.get(url, params=params, headers=HEADERS)
            response.raise_for_status()
            data = response.json()
            if not isinstance(data, list):
                return []

            valid = [
                p
                for p in data
                if p.get("pit_duration") is not None and p.get("pit_duration") > 0
            ]
            valid.sort(key=lambda p: p["pit_duration"])
            top_stops = valid[:10]
            _set_cache(cache_key, top_stops, RESULTS_TTL)
            return top_stops
    except httpx.HTTPError as exc:
        raise OpenF1ServiceError(
            f"Falha ao consultar pit stops na OpenF1 API: {exc}"
        ) from exc


async def fetch_session_stints(session_key: int) -> list[dict]:
    cache_key = f"stints:{session_key}"
    cached = _get_from_cache(cache_key)
    if cached is not None:
        return cached

    url = f"{BASE_URL}/stints"
    params = {"session_key": session_key}

    try:
        async with httpx.AsyncClient(timeout=TIMEOUT_SECONDS) as client:
            response = await client.get(url, params=params, headers=HEADERS)
            response.raise_for_status()
            data = response.json()
            if not isinstance(data, list):
                return []

            data.sort(
                key=lambda s: (s.get("driver_number", 0), s.get("stint_number", 0))
            )
            _set_cache(cache_key, data, RESULTS_TTL)
            return data
    except httpx.HTTPError as exc:
        raise OpenF1ServiceError(
            f"Falha ao consultar stints na OpenF1 API: {exc}"
        ) from exc