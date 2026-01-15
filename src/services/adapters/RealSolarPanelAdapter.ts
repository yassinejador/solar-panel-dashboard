import type {
  SolarPanelData,
  HistoricalEnergyData,
  EnergyPrediction,
  EnergyStatistics,
  TimeRange,
} from '@/types/solar-panel.types';
import type { SolarPanelAdapter, AdapterConfig } from './SolarPanelAdapter';

export class RealSolarPanelAdapter implements SolarPanelAdapter {
  private endpoint: string;
  private apiKey?: string;
  private ws?: WebSocket;
  private listeners: Set<(data: SolarPanelData) => void> = new Set();

  constructor(config: AdapterConfig) {
    this.endpoint = config.endpoint || 'http://localhost:8080';
    this.apiKey = config.apiKey;
  }

  async connect(): Promise<void> {
    try {
      // Test connection to the device
      const response = await fetch(`${this.endpoint}/api/status`, {
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Failed to connect: ${response.statusText}`);
      }

      console.log('RealSolarPanelAdapter: Connected to solar panel device');
    } catch (error) {
      console.error('RealSolarPanelAdapter: Connection failed', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (this.ws) {
      this.ws.close();
      this.ws = undefined;
    }
    this.listeners.clear();
    console.log('RealSolarPanelAdapter: Disconnected from solar panel device');
  }

  async getCurrentData(): Promise<SolarPanelData> {
    try {
      const response = await fetch(`${this.endpoint}/api/current`, {
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch current data: ${response.statusText}`);
      }

      const data = await response.json();
      return this.transformCurrentData(data);
    } catch (error) {
      console.error('RealSolarPanelAdapter: Failed to get current data', error);
      throw error;
    }
  }

  async getHistoricalData(timeRange: TimeRange): Promise<HistoricalEnergyData[]> {
    try {
      const params = new URLSearchParams({
        start: timeRange.start.toISOString(),
        end: timeRange.end.toISOString(),
      });

      const response = await fetch(`${this.endpoint}/api/historical?${params}`, {
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch historical data: ${response.statusText}`);
      }

      const data = await response.json();
      return this.transformHistoricalData(data);
    } catch (error) {
      console.error('RealSolarPanelAdapter: Failed to get historical data', error);
      throw error;
    }
  }

  async getEnergyStatistics(timeRange: TimeRange): Promise<EnergyStatistics> {
    try {
      const params = new URLSearchParams({
        start: timeRange.start.toISOString(),
        end: timeRange.end.toISOString(),
      });

      const response = await fetch(`${this.endpoint}/api/statistics?${params}`, {
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch statistics: ${response.statusText}`);
      }

      const data = await response.json();
      return this.transformStatistics(data, timeRange);
    } catch (error) {
      console.error('RealSolarPanelAdapter: Failed to get statistics', error);
      throw error;
    }
  }

  async getPredictions(days: number): Promise<EnergyPrediction[]> {
    try {
      const response = await fetch(`${this.endpoint}/api/predictions?days=${days}`, {
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch predictions: ${response.statusText}`);
      }

      const data = await response.json();
      return this.transformPredictions(data);
    } catch (error) {
      console.error('RealSolarPanelAdapter: Failed to get predictions', error);
      throw error;
    }
  }

  subscribeToRealTimeUpdates(callback: (data: SolarPanelData) => void): () => void {
    this.listeners.add(callback);

    if (!this.ws) {
      this.initializeWebSocket();
    }

    return () => {
      this.listeners.delete(callback);
      if (this.listeners.size === 0 && this.ws) {
        this.ws.close();
        this.ws = undefined;
      }
    };
  }

  private initializeWebSocket(): void {
    const wsProtocol = this.endpoint.startsWith('https') ? 'wss' : 'ws';
    const wsUrl = this.endpoint.replace(/^https?/, wsProtocol);

    this.ws = new WebSocket(`${wsUrl}/ws/realtime`);

    this.ws.onopen = () => {
      console.log('RealSolarPanelAdapter: WebSocket connected');

      // Send authentication if API key is provided
      if (this.apiKey && this.ws) {
        this.ws.send(JSON.stringify({ type: 'auth', apiKey: this.apiKey }));
      }
    };

    this.ws.onmessage = (event) => {
      try {
        const rawData = JSON.parse(event.data);
        const data = this.transformCurrentData(rawData);
        this.listeners.forEach(listener => listener(data));
      } catch (error) {
        console.error('RealSolarPanelAdapter: Failed to parse WebSocket message', error);
      }
    };

    this.ws.onerror = (error) => {
      console.error('RealSolarPanelAdapter: WebSocket error', error);
    };

    this.ws.onclose = () => {
      console.log('RealSolarPanelAdapter: WebSocket disconnected');
      this.ws = undefined;

      // Attempt to reconnect if there are still listeners
      if (this.listeners.size > 0) {
        setTimeout(() => this.initializeWebSocket(), 5000);
      }
    };
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.apiKey) {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    }

    return headers;
  }

  // Transform methods - adapt these based on your actual device API response format
  private transformCurrentData(data: any): SolarPanelData {
    return {
      orientation: {
        horizontal: data.orientation?.horizontal || data.horizontalAngle || 0,
        vertical: data.orientation?.vertical || data.verticalAngle || 0,
        timestamp: new Date(data.timestamp || Date.now()),
      },
      energy: {
        current: data.power || data.currentPower || 0,
        voltage: data.voltage || 0,
        current_amperage: data.current || data.amperage || 0,
        timestamp: new Date(data.timestamp || Date.now()),
      },
      status: {
        isOnline: data.online ?? true,
        isTracking: data.tracking ?? data.isTracking ?? false,
        lastUpdate: new Date(data.lastUpdate || data.timestamp || Date.now()),
        batteryLevel: data.battery || data.batteryLevel,
        temperature: data.temperature || data.temp,
        errors: (data.errors || []).map((error: any) => ({
          id: error.id || String(Date.now()),
          severity: error.severity || 'warning',
          message: error.message || 'Unknown error',
          timestamp: new Date(error.timestamp || Date.now()),
        })),
      },
    };
  }

  private transformHistoricalData(data: any[]): HistoricalEnergyData[] {
    return data.map(item => ({
      timestamp: new Date(item.timestamp || item.time),
      energy: item.energy || item.energyWh || 0,
      power: item.power || item.avgPower || 0,
    }));
  }

  private transformStatistics(data: any, timeRange: TimeRange): EnergyStatistics {
    return {
      total: data.total || data.totalEnergy || 0,
      average: data.average || data.avgPower || 0,
      peak: data.peak || data.maxPower || 0,
      peakTime: new Date(data.peakTime || data.peakTimestamp || Date.now()),
      timeRange,
    };
  }

  private transformPredictions(data: any[]): EnergyPrediction[] {
    return data.map(item => ({
      date: new Date(item.date || item.timestamp),
      predictedEnergy: item.energy || item.prediction || 0,
      confidence: item.confidence || 0.5,
    }));
  }
}
