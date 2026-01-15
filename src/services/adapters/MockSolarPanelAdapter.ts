import type {
  SolarPanelData,
  HistoricalEnergyData,
  EnergyPrediction,
  EnergyStatistics,
  TimeRange,
} from '@/types/solar-panel.types';
import type { SolarPanelAdapter, AdapterConfig } from './SolarPanelAdapter';

export class MockSolarPanelAdapter implements SolarPanelAdapter {
  private updateInterval: number;
  private intervalId?: number;
  private listeners: Set<(data: SolarPanelData) => void> = new Set();

  constructor(config?: AdapterConfig) {
    this.updateInterval = config?.refreshInterval || 2000;
  }

  async connect(): Promise<void> {
    console.log('MockSolarPanelAdapter: Connected to mock solar panel');
  }

  async disconnect(): Promise<void> {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.listeners.clear();
    console.log('MockSolarPanelAdapter: Disconnected from mock solar panel');
  }

  async getCurrentData(): Promise<SolarPanelData> {
    return this.generateMockData();
  }

  async getHistoricalData(timeRange: TimeRange): Promise<HistoricalEnergyData[]> {
    const data: HistoricalEnergyData[] = [];
    const start = new Date(timeRange.start);
    const end = new Date(timeRange.end);
    const hoursDiff = Math.abs(end.getTime() - start.getTime()) / (1000 * 60 * 60);

    const points = Math.min(Math.floor(hoursDiff), 168); // Max 1 week hourly data

    for (let i = 0; i < points; i++) {
      const timestamp = new Date(start.getTime() + (i * (end.getTime() - start.getTime()) / points));
      const hour = timestamp.getHours();

      // Simulate solar pattern: peak at noon, zero at night
      const solarFactor = hour >= 6 && hour <= 18
        ? Math.sin(((hour - 6) / 12) * Math.PI)
        : 0;

      const basePower = 150 + Math.random() * 50;
      const power = basePower * solarFactor;

      data.push({
        timestamp,
        energy: power,
        power: power,
      });
    }

    return data;
  }

  async getEnergyStatistics(timeRange: TimeRange): Promise<EnergyStatistics> {
    const historicalData = await this.getHistoricalData(timeRange);

    const powers = historicalData.map(d => d.power);
    const total = historicalData.reduce((sum, d) => sum + d.energy, 0);
    const average = total / historicalData.length;
    const peak = Math.max(...powers);
    const peakIndex = powers.indexOf(peak);

    return {
      total,
      average,
      peak,
      peakTime: historicalData[peakIndex].timestamp,
      timeRange,
    };
  }

  async getPredictions(days: number): Promise<EnergyPrediction[]> {
    const predictions: EnergyPrediction[] = [];
    const now = new Date();

    for (let i = 1; i <= days; i++) {
      const date = new Date(now);
      date.setDate(date.getDate() + i);

      // Simulate weather variability
      const baseEnergy = 1800; // Base daily energy in Wh
      const variability = 0.3;
      const randomFactor = 1 + (Math.random() - 0.5) * variability;

      predictions.push({
        date,
        predictedEnergy: baseEnergy * randomFactor,
        confidence: 0.7 + Math.random() * 0.2, // 70-90% confidence
      });
    }

    return predictions;
  }

  subscribeToRealTimeUpdates(callback: (data: SolarPanelData) => void): () => void {
    this.listeners.add(callback);

    if (!this.intervalId) {
      this.intervalId = window.setInterval(() => {
        const data = this.generateMockData();
        this.listeners.forEach(listener => listener(data));
      }, this.updateInterval);
    }

    // Return unsubscribe function
    return () => {
      this.listeners.delete(callback);
      if (this.listeners.size === 0 && this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = undefined;
      }
    };
  }

  private generateMockData(): SolarPanelData {
    const now = new Date();
    const hour = now.getHours();

    // Simulate solar intensity based on time of day
    const solarFactor = hour >= 6 && hour <= 18
      ? Math.sin(((hour - 6) / 12) * Math.PI)
      : 0;

    const basePower = 150 + Math.random() * 50;
    const power = basePower * solarFactor;
    const voltage = 12 + Math.random() * 2;
    const current = power / voltage;

    // Simulate panel tracking the sun
    const horizontalBase = 90 + (hour - 12) * 7.5; // -90 to +90 from noon
    const horizontal = Math.max(0, Math.min(180, horizontalBase + (Math.random() - 0.5) * 5));

    const verticalBase = 45 + solarFactor * 20;
    const vertical = Math.max(0, Math.min(180, verticalBase + (Math.random() - 0.5) * 5));

    return {
      orientation: {
        horizontal,
        vertical,
        timestamp: now,
      },
      energy: {
        current: power,
        voltage,
        current_amperage: current,
        timestamp: now,
      },
      status: {
        isOnline: true,
        isTracking: solarFactor > 0.1,
        lastUpdate: now,
        batteryLevel: 75 + Math.random() * 20,
        temperature: 25 + Math.random() * 15 + solarFactor * 10,
        errors: [],
      },
    };
  }
}
