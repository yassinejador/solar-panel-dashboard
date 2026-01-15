export interface PanelOrientation {
  horizontal: number; // 0-180 degrees
  vertical: number; // 0-180 degrees
  timestamp: Date;
}

export interface EnergyData {
  current: number; // Current power in watts
  voltage: number; // Voltage in volts
  current_amperage: number; // Current in amperes
  timestamp: Date;
}

export interface HistoricalEnergyData {
  timestamp: Date;
  energy: number; // Energy in watt-hours
  power: number; // Average power in watts
}

export interface EnergyPrediction {
  date: Date;
  predictedEnergy: number; // Predicted energy in watt-hours
  confidence: number; // Confidence level 0-1
}

export interface SystemStatus {
  isOnline: boolean;
  isTracking: boolean;
  lastUpdate: Date;
  batteryLevel?: number; // Optional battery level 0-100
  temperature?: number; // Optional temperature in Celsius
  errors: SystemError[];
}

export interface SystemError {
  id: string;
  severity: 'warning' | 'error' | 'critical';
  message: string;
  timestamp: Date;
}

export interface SolarPanelData {
  orientation: PanelOrientation;
  energy: EnergyData;
  status: SystemStatus;
}

export interface TimeRange {
  start: Date;
  end: Date;
}

export interface EnergyStatistics {
  total: number; // Total energy in the time range
  average: number; // Average power
  peak: number; // Peak power
  peakTime: Date; // When peak occurred
  timeRange: TimeRange;
}
