import type { SeasonData } from '../types';

export async function fetchSeasonData(): Promise<SeasonData> {
  const response = await fetch('/data/season-data.json');

  if (!response.ok) {
    throw new Error('Unable to load season data');
  }

  return response.json();
}
