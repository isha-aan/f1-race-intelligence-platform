import type { InsightCard, SeasonData } from '../types';

const FINISHED_STATUS_KEYWORDS = ['dnf', 'retired', 'collision', 'accident', 'excluded', 'disqualified', 'suspended'];

const roundNumber = (value: number, precision = 1) => Number(value.toFixed(precision));

const average = (values: number[]) => (values.length ? values.reduce((sum, item) => sum + item, 0) / values.length : 0);

const variance = (values: number[]) => {
  if (values.length < 2) {
    return 0;
  }
  const avg = average(values);
  return values.reduce((sum, value) => sum + Math.pow(value - avg, 2), 0) / values.length;
};

const isFinished = (status: string) => {
  const normalized = status?.toLowerCase() ?? 'finished';
  return !FINISHED_STATUS_KEYWORDS.some((keyword) => normalized.includes(keyword));
};

export function getSeasonKpis(data: SeasonData) {
  const totalRaces = data.races.length;
  const totalDrivers = data.drivers.length;
  const totalTeams = data.teams.length;
  const fastestLap = data.raceResults.reduce((best, result) => {
    if (!result.fastestLapTime) return best;
    return !best || result.fastestLapTime < best ? result.fastestLapTime : best;
  }, '');
  const avgPit = data.pitStops.length
    ? data.pitStops.reduce((sum, pit) => sum + pit.duration, 0) / data.pitStops.length
    : 0;
  const totalOvertakes = data.raceResults.reduce((sum, result) => sum + (result.overtakes || 0), 0);

  return {
    totalRaces,
    totalDrivers,
    totalTeams,
    fastestLap: fastestLap || 'N/A',
    avgPitStopTime: roundNumber(avgPit, 2),
    totalOvertakes,
  };
}

export function getDriverAnalytics(data: SeasonData, driverId: string) {
  const results = data.raceResults.filter((result) => result.driverId === driverId);
  const qualifying = data.qualifyingResults.filter((result) => result.driverId === driverId);
  const finishedResults = results.filter((result) => isFinished(result.status));
  const finishPositions = finishedResults.map((result) => result.finishPosition).filter((value) => value > 0);
  const qualifyPositions = qualifying.map((result) => result.position).filter((value) => value > 0);
  const positionsGained = results.reduce((sum, result) => sum + Math.max(0, result.startPosition - result.finishPosition), 0);
  const wins = results.filter((result) => result.finishPosition === 1).length;
  const podiums = results.filter((result) => result.finishPosition > 0 && result.finishPosition <= 3).length;
  const fastestLaps = results.filter((result) => Boolean(result.fastestLapTime)).length;
  const dnfCount = results.filter((result) => !isFinished(result.status)).length;
  const avgFinish = roundNumber(average(finishPositions), 2);
  const avgQualifying = roundNumber(average(qualifyPositions), 2);
  const finishVariance = roundNumber(variance(finishPositions), 2);
  const qualVariance = roundNumber(variance(qualifyPositions), 2);
  const consistencyScore = Math.max(0, 100 - finishVariance * 3 - qualVariance * 1.5 - dnfCount * 5);
  const racecraftScore = Math.max(0, positionsGained * 3 + fastestLaps * 5 + (finishedResults.length ? 10 / average(finishPositions) : 0));

  return {
    wins,
    podiums,
    avgFinish: Number.isNaN(avgFinish) ? 0 : avgFinish,
    avgQualifying: Number.isNaN(avgQualifying) ? 0 : avgQualifying,
    positionsGained,
    fastestLaps,
    consistencyScore: roundNumber(consistencyScore, 1),
    racecraftScore: roundNumber(racecraftScore, 1),
    finishVariance,
    qualVariance,
  };
}

export function getTeamAnalytics(data: SeasonData, teamId: string) {
  const teamDrivers = data.drivers.filter((driver) => driver.teamId === teamId).map((driver) => driver.driverId);
  const results = data.raceResults.filter((result) => teamDrivers.includes(result.driverId));
  const totalPoints = roundNumber(results.reduce((sum, result) => sum + result.points, 0), 1);
  const wins = results.filter((result) => result.finishPosition === 1).length;
  const podiums = results.filter((result) => result.finishPosition > 0 && result.finishPosition <= 3).length;
  const finishPositions = results.filter((result) => result.finishPosition > 0).map((result) => result.finishPosition);
  const reliability = results.length ? roundNumber((results.filter((result) => isFinished(result.status)).length / results.length) * 100, 1) : 0;
  const avgFinish = roundNumber(average(finishPositions), 2);
  const pitDurations = data.pitStops.filter((pit) => teamDrivers.includes(pit.driverId)).map((pit) => pit.duration);
  const avgPit = pitDurations.length ? average(pitDurations) : 0;
  const pointsPerRace = data.races.length ? totalPoints / data.races.length : 0;
  const efficiencyScore = roundNumber(pointsPerRace * (reliability / 100) * (avgPit ? 20 / avgPit : 1), 1);

  return {
    totalPoints,
    wins,
    podiums,
    avgFinish: Number.isNaN(avgFinish) ? 0 : avgFinish,
    reliability,
    efficiencyScore,
    avgPitStop: roundNumber(avgPit, 2),
    pointsPerRace: roundNumber(pointsPerRace, 2),
  };
}

export function getDriverProgression(data: SeasonData, driverId: string) {
  const sortedRaces = [...data.races].sort((a, b) => a.round - b.round);
  const progression = sortedRaces.map((race) => {
    const result = data.raceResults.find((item) => item.raceId === race.raceId && item.driverId === driverId);
    return {
      round: race.name,
      points: result?.points ?? 0,
      finish: result?.finishPosition ?? 0,
    };
  });
  let cumulative = 0;
  return progression.map((row) => ({ round: row.round, driver: (cumulative += row.points) }));
}

export function getConstructorProgression(data: SeasonData, teamId: string) {
  const sortedRaces = [...data.races].sort((a, b) => a.round - b.round);
  const progression = sortedRaces.map((race) => {
    const raceResults = data.raceResults.filter((item) => item.raceId === race.raceId);
    const points = raceResults
      .filter((result) => {
        const driver = data.drivers.find((driverItem) => driverItem.driverId === result.driverId);
        return driver?.teamId === teamId;
      })
      .reduce((sum, result) => sum + result.points, 0);
    return { round: race.name, points };
  });
  let cumulative = 0;
  return progression.map((row) => ({ round: row.round, team: (cumulative += row.points) }));
}

export function getWinDistribution(data: SeasonData) {
  const winsByDriver = data.raceResults.reduce<Record<string, number>>((acc, result) => {
    if (result.finishPosition === 1) {
      acc[result.driverId] = (acc[result.driverId] || 0) + 1;
    }
    return acc;
  }, {});
  return Object.entries(winsByDriver)
    .map(([driverId, wins]) => ({ driver: data.drivers.find((driver) => driver.driverId === driverId)?.name ?? driverId, wins }))
    .sort((a, b) => b.wins - a.wins);
}

export function getPodiumDistribution(data: SeasonData) {
  const podiumByDriver = data.raceResults.reduce<Record<string, number>>((acc, result) => {
    if (result.finishPosition > 0 && result.finishPosition <= 3) {
      acc[result.driverId] = (acc[result.driverId] || 0) + 1;
    }
    return acc;
  }, {});
  return Object.entries(podiumByDriver)
    .map(([driverId, podiums]) => ({ driver: data.drivers.find((driver) => driver.driverId === driverId)?.name ?? driverId, podiums }))
    .sort((a, b) => b.podiums - a.podiums);
}

export function getInsights(data: SeasonData): InsightCard[] {
  const driverMetrics = data.drivers.map((driver) => ({
    driverId: driver.driverId,
    ...getDriverAnalytics(data, driver.driverId),
  }));

  const bestConsistency = driverMetrics.reduce((best, current) => (current.consistencyScore > best.consistencyScore ? current : best), driverMetrics[0]);
  const bestRacecraft = driverMetrics.reduce((best, current) => (current.racecraftScore > best.racecraftScore ? current : best), driverMetrics[0]);
  const teamScores = data.teams.map((team) => ({ teamId: team.teamId, ...getTeamAnalytics(data, team.teamId) }));
  const bestEfficiency = teamScores.reduce((best, current) => (current.efficiencyScore > best.efficiencyScore ? current : best), teamScores[0]);

  return [
    {
      title: 'Highest consistency',
      description: 'Driver with the smallest finish variance and strongest points reliability.',
      value: data.drivers.find((driver) => driver.driverId === bestConsistency.driverId)?.name ?? 'N/A',
    },
    {
      title: 'Best racecraft',
      description: 'Driver capturing the most positions and strongest pace under race conditions.',
      value: data.drivers.find((driver) => driver.driverId === bestRacecraft.driverId)?.name ?? 'N/A',
    },
    {
      title: 'Team efficiency leader',
      description: 'Constructor with the highest points-per-race efficiency and reliability score.',
      value: data.teams.find((team) => team.teamId === bestEfficiency.teamId)?.name ?? 'N/A',
    },
  ];
}
