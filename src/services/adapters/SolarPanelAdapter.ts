import type {
  SolarPanelData,
  HistoricalEnergyData,
  EnergyPrediction,
  EnergyStatistics,
  TimeRange,
} from '@/types/solar-panel.types';

export interface SolarPanelAdapter {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  getCurrentData(): Promise<SolarPanelData>;
  getHistoricalData(timeRange: TimeRange): Promise<HistoricalEnergyData[]>;
  getEnergyStatistics(timeRange: TimeRange): Promise<EnergyStatistics>;
  getPredictions(days: number): Promise<EnergyPrediction[]>;
  subscribeToRealTimeUpdates(callback: (data: SolarPanelData) => void): () => void;
}

export interface AdapterConfig {
  endpoint?: string;
  apiKey?: string;
  refreshInterval?: number;
}
