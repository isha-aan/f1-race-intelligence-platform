import { useEffect, useState } from 'react';
import type { SeasonData } from '../types';
import { fetchSeasonData } from '../services/dataService';

export function useSeasonData() {
  const [data, setData] = useState<SeasonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSeasonData()
      .then((result) => setData(result))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
