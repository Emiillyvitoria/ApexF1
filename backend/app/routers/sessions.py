from fastapi import APIRouter, HTTPException, Query

from app.schemas import (
    DriverResponse,
    PitStopResponse,
    PositionResultResponse,
    SessionResponse,
    StintResponse,
    WeatherResponse,
)
from app.services.openf1_service import (
    OpenF1ServiceError,
    fetch_drivers_by_session,
    fetch_session_pit_stops,
    fetch_session_results,
    fetch_session_stints,
    fetch_session_weather,
    fetch_sessions,
)

router = APIRouter(prefix="/api/v1/sessions", tags=["Sessions"])


@router.get("", response_model=list[SessionResponse])
async def list_race_sessions(
    year: int = Query(default=2026, ge=2023, le=2026),
) -> list[dict]:
    try:
        sessions = await fetch_sessions(year=year)
        races = [s for s in sessions if s.get("session_name") == "Race"]
        races.sort(key=lambda s: s.get("date_start", ""))
        return races
    except OpenF1ServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc


@router.get("/{session_key}/drivers", response_model=list[DriverResponse])
async def list_drivers_by_session(session_key: int) -> list[dict]:
    try:
        return await fetch_drivers_by_session(session_key=session_key)
    except OpenF1ServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc


@router.get("/{session_key}/results", response_model=list[PositionResultResponse])
async def list_session_results(session_key: int) -> list[dict]:
    try:
        return await fetch_session_results(session_key=session_key)
    except OpenF1ServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc
    
@router.get("/{session_key}/weather", response_model=list[WeatherResponse])
async def list_session_weather(session_key: int) -> list[dict]:
    try:
        return await fetch_session_weather(session_key=session_key)
    except OpenF1ServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc


@router.get("/{session_key}/pit", response_model=list[PitStopResponse])
async def list_session_pit_stops(session_key: int) -> list[dict]:
    try:
        return await fetch_session_pit_stops(session_key=session_key)
    except OpenF1ServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc


@router.get("/{session_key}/stints", response_model=list[StintResponse])
async def list_session_stints(session_key: int) -> list[dict]:
    try:
        return await fetch_session_stints(session_key=session_key)
    except OpenF1ServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc