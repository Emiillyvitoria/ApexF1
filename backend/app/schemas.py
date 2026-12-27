from pydantic import BaseModel


class SessionResponse(BaseModel):
    session_key: int
    session_name: str
    session_type: str
    date_start: str
    date_end: str
    circuit_short_name: str
    country_name: str
    location: str
    year: int


class DriverResponse(BaseModel):
    driver_number: int
    broadcast_name: str
    full_name: str
    name_acronym: str
    team_name: str
    team_colour: str | None = None
    country_code: str | None = None
    headshot_url: str | None = None

class PositionResultResponse(BaseModel):
    driver_number: int
    position: int
    date: str

class WeatherResponse(BaseModel):
    date: str
    air_temperature: float | None = None
    track_temperature: float | None = None
    humidity: float | None = None
    wind_speed: float | None = None
    rainfall: int | None = None


class PitStopResponse(BaseModel):
    driver_number: int
    lap_number: int | None = None
    pit_duration: float | None = None
    date: str | None = None


class StintResponse(BaseModel):
    driver_number: int
    stint_number: int
    compound: str | None = None
    lap_start: int | None = None
    lap_end: int | None = None