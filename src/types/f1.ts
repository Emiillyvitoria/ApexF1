export interface DriverSummary {
    id:string
    name:string
    number:number
    team:string
    teamColor:string
    nationality:string
    points: number
    wins:number 
}

export interface TeamSummary {
    id:string
    name:string
    points: number
    color:string
    drivers:[string,string]
}

export interface RaceResultSummary {
    position:number
    driver:string
    team:string
    teamColor:string
    lapTime:string
    points:number
}

export type RaceStatus = 'completed' | 'upcoming'

export interface RaceEvent {
  id: string
  round: number
  name: string
  circuit: string
  location: string
  date: string
  status: RaceStatus
  winnerDemo?: string
}