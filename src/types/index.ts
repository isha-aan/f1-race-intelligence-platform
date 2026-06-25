export interface DriverInfo {
  driverId: string;
  name: string;
  teamId: string;
  number: number;
  nationality: string;
}

export interface TeamInfo {
  teamId: string;
  name: string;
  abbreviation: string;
  color: string;
}

export interface RaceInfo {
  raceId: string;
  round: number;
  name: string;
  circuit: string;
  location: string;
  date: string;
  lengthKm: number;
  averageSpeed: number;
}

export interface QualifyingResult {
  raceId: string;
  driverId: string;
  position: number;
  time: string;
}

export interface RaceResult {
  raceId: string;
  driverId: string;
  startPosition: number;
  finishPosition: number;
  points: number;
  lapsCompleted: number;
  status: string;
  fastestLapTime: string;
  tireStrategy: string;
  overtakes: number;
}

export interface PitStop {
  raceId: string;
  driverId: string;
  lap: number;
  duration: number;
  compound: string;
}

export interface SeasonData {
  drivers: DriverInfo[];
  teams: TeamInfo[];
  races: RaceInfo[];
  qualifyingResults: QualifyingResult[];
  raceResults: RaceResult[];
  pitStops: PitStop[];
}

export interface SeasonMetrics {
  totalRaces: number;
  totalDrivers: number;
  totalTeams: number;
  fastestLap: string;
  avgPitStopTime: number;
  totalOvertakes: number;
}

export interface ProgressPoint {
  race: string;
  value: number;
  label: string;
}

export interface InsightCard {
  title: string;
  description: string;
  value: string;
}

export interface SelectorOption {
  value: string;
  label: string;
}
