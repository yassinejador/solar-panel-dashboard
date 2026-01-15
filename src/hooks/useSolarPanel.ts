import { useState, useEffect, useCallback } from 'react';
import type { SolarPanelData, TimeRange, HistoricalEnergyData, EnergyStatistics, EnergyPrediction } from '@/types/solar-panel.types';
import { SolarPanelService } from '@/services/SolarPanelService';

export function useSolarPanelRealtime() {
  const [data, setData] = useState<SolarPanelData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const adapter = SolarPanelService.getInstance();

    // Get initial data
    adapter.getCurrentData()
      .then(initialData => {
        setData(initialData);
        setIsLoading(false);
      })
      .catch(err => {
        setError(err);
        setIsLoading(false);
      });

    // Subscribe to real-time updates
    const unsubscribe = adapter.subscribeToRealTimeUpdates((newData) => {
      setData(newData);
      setError(null);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return { data, isLoading, error };
}

export function useSolarPanelHistory(timeRange: TimeRange) {
  const [data, setData] = useState<HistoricalEnergyData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const adapter = SolarPanelService.getInstance();
      const historicalData = await adapter.getHistoricalData(timeRange);
      setData(historicalData);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, [timeRange]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, error, refetch: fetchData };
}

export function useSolarPanelStatistics(timeRange: TimeRange) {
  const [data, setData] = useState<EnergyStatistics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const adapter = SolarPanelService.getInstance();
      const stats = await adapter.getEnergyStatistics(timeRange);
      setData(stats);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, [timeRange]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, error, refetch: fetchData };
}

export function useSolarPanelPredictions(days: number = 30) {
  const [data, setData] = useState<EnergyPrediction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const adapter = SolarPanelService.getInstance();
      const predictions = await adapter.getPredictions(days);
      setData(predictions);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, [days]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, error, refetch: fetchData };
}
