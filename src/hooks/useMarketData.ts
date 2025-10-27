import { useState, useEffect, useCallback } from 'react';
import { Person } from '../types/game';
import { loadMarketData } from '../utils/dataProcessing';

export const useMarketData = () => {
  const [marketPopulation, setMarketPopulation] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await loadMarketData();
      setMarketPopulation(data);
    } catch (error) {
      console.error('Error loading market data:', error);
      setError(error instanceof Error ? error.message : 'Unknown error occurred');
      setMarketPopulation([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const retry = useCallback(() => {
    loadData();
  }, [loadData]);

  return { marketPopulation, loading, error, retry };
};