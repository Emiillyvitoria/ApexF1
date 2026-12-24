import type { DriverSummary, RaceEvent,RaceResultSummary, TeamSummary } from '../types/f1'

// AVISO: Todos os valores abaixo são DEMONSTRATIVOS (fictícios)
// para construção da interface antes da integração com a OpenF1 API.

export const MOCK_SEASON_STATS = {
  seasonLabel: 'Temporada Demo',
  racesCompleted: '12 / 24',
  activeDrivers: 20,
  totalTeams: 10,
  fastestLapDemo: '1:18.432',
}

export const MOCK_TOP_DRIVERS: DriverSummary[] = [
  {
    id: 'drv-1',
    name: 'Piloto Demo A',
    number: 1,
    team: 'Equipe Vermelha',
    teamColor: '#E10600',
    nationality: 'BRA',
    points: 245,
    wins: 6,
  },
  {
    id: 'drv-2',
    name: 'Piloto Demo B',
    number: 4,
    team: 'Equipe Laranja',
    teamColor: '#F97316',
    nationality: 'GBR',
    points: 218,
    wins: 3,
  },
  {
    id: 'drv-3',
    name: 'Piloto Demo C',
    number: 16,
    team: 'Equipe Azul',
    teamColor: '#3B82F6',
    nationality: 'MON',
    points: 194,
    wins: 2,
  },
]

export const MOCK_TOP_TEAMS: TeamSummary[] = [
  {
    id: 'team-1',
    name: 'Equipe Vermelha',
    color: '#E10600',
    points: 412,
    drivers: ['Piloto Demo A', 'Piloto Demo D'],
  },
  {
    id: 'team-2',
    name: 'Equipe Laranja',
    color: '#F97316',
    points: 389,
    drivers: ['Piloto Demo B', 'Piloto Demo E'],
  },
  {
    id: 'team-3',
    name: 'Equipe Azul',
    color: '#3B82F6',
    points: 334,
    drivers: ['Piloto Demo C', 'Piloto Demo F'],
  },
]

export const MOCK_LAST_RACE_RESULTS: RaceResultSummary[] = [
  {
    position: 1,
    driver: 'Piloto Demo A',
    team: 'Equipe Vermelha',
    teamColor: '#E10600',
    lapTime: '1:18.432',
    points: 25,
  },
  {
    position: 2,
    driver: 'Piloto Demo B',
    team: 'Equipe Laranja',
    teamColor: '#F97316',
    lapTime: '1:18.710',
    points: 18,
  },
  {
    position: 3,
    driver: 'Piloto Demo C',
    team: 'Equipe Azul',
    teamColor: '#3B82F6',
    lapTime: '1:19.005',
    points: 15,
  },
  {
    position: 4,
    driver: 'Piloto Demo D',
    team: 'Equipe Vermelha',
    teamColor: '#E10600',
    lapTime: '1:19.240',
    points: 12,
  },
  {
    position: 5,
    driver: 'Piloto Demo E',
    team: 'Equipe Laranja',
    teamColor: '#F97316',
    lapTime: '1:19.512',
    points: 10,
  },
]

export const MOCK_ALL_DRIVERS: DriverSummary[] = [
  {
    id: 'drv-1',
    name: 'Piloto Demo A',
    number: 1,
    team: 'Equipe Vermelha',
    teamColor: '#E10600',
    nationality: 'BRA',
    points: 245,
    wins: 6,
  },
  {
    id: 'drv-2',
    name: 'Piloto Demo B',
    number: 4,
    team: 'Equipe Laranja',
    teamColor: '#F97316',
    nationality: 'GBR',
    points: 218,
    wins: 3,
  },
  {
    id: 'drv-3',
    name: 'Piloto Demo C',
    number: 16,
    team: 'Equipe Azul',
    teamColor: '#3B82F6',
    nationality: 'MON',
    points: 194,
    wins: 2,
  },
  {
    id: 'drv-4',
    name: 'Piloto Demo D',
    number: 55,
    team: 'Equipe Vermelha',
    teamColor: '#E10600',
    nationality: 'ESP',
    points: 167,
    wins: 1,
  },
  {
    id: 'drv-5',
    name: 'Piloto Demo E',
    number: 81,
    team: 'Equipe Laranja',
    teamColor: '#F97316',
    nationality: 'AUS',
    points: 171,
    wins: 0,
  },
  {
    id: 'drv-6',
    name: 'Piloto Demo F',
    number: 63,
    team: 'Equipe Azul',
    teamColor: '#3B82F6',
    nationality: 'GBR',
    points: 140,
    wins: 0,
  },
]

export const MOCK_ALL_TEAMS: TeamSummary[] = [
  {
    id: 'team-1',
    name: 'Equipe Vermelha',
    color: '#E10600',
    points: 412,
    drivers: ['Piloto Demo A', 'Piloto Demo D'],
  },
  {
    id: 'team-2',
    name: 'Equipe Laranja',
    color: '#F97316',
    points: 389,
    drivers: ['Piloto Demo B', 'Piloto Demo E'],
  },
  {
    id: 'team-3',
    name: 'Equipe Azul',
    color: '#3B82F6',
    points: 334,
    drivers: ['Piloto Demo C', 'Piloto Demo F'],
  },
]
export const MOCK_RACES: RaceEvent[] = [
  {
    id: 'gp-1',
    round: 1,
    name: 'GP Demonstrativo de Abertura',
    circuit: 'Circuito Internacional Alfa',
    location: 'Cidade Demo A',
    date: '02 Mar (Demo)',
    status: 'completed',
    winnerDemo: 'Piloto Demo A',
  },
  {
    id: 'gp-2',
    round: 2,
    name: 'GP Demonstrativo do Deserto',
    circuit: 'Autódromo Areias Douradas',
    location: 'Cidade Demo B',
    date: '16 Mar (Demo)',
    status: 'completed',
    winnerDemo: 'Piloto Demo B',
  },
  {
    id: 'gp-3',
    round: 3,
    name: 'GP Demonstrativo da Costa',
    circuit: 'Circuito Baía Sul',
    location: 'Cidade Demo C',
    date: '30 Mar (Demo)',
    status: 'completed',
    winnerDemo: 'Piloto Demo A',
  },
  {
    id: 'gp-4',
    round: 4,
    name: 'GP Demonstrativo Urbano',
    circuit: 'Traçado de Rua Central',
    location: 'Cidade Demo D',
    date: '13 Abr (Demo)',
    status: 'upcoming',
  },
  {
    id: 'gp-5',
    round: 5,
    name: 'GP Demonstrativo da Montanha',
    circuit: 'Autódromo Serra Alta',
    location: 'Cidade Demo E',
    date: '27 Abr (Demo)',
    status: 'upcoming',
  },
]