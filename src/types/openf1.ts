export interface OpenF1Session {
  session_key: number
  session_name: string
  session_type: string
  date_start: string
  date_end: string
  circuit_short_name: string
  country_name: string
  location: string
  year: number
}

export interface OpenF1Driver {
  driver_number: number
  broadcast_name: string
  full_name: string
  name_acronym: string
  team_name: string
  team_colour: string | null
  country_code: string | null
  headshot_url: string | null
}

export interface OpenF1PositionResult {
  driver_number: number
  position: number
  date: string
}

export interface OpenF1Weather {
  date: string
  air_temperature: number | null
  track_temperature: number | null
  humidity: number | null
  wind_speed: number | null
  rainfall: number | null
}

export interface OpenF1PitStop {
  driver_number: number
  lap_number: number | null
  pit_duration: number | null
  date: string | null
}

export interface OpenF1Stint {
  driver_number: number
  stint_number: number
  compound: string | null
  lap_start: number | null
  lap_end: number | null
}