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