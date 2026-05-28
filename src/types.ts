export interface StorageRecord {
  id: string;
  timestamp: string;
  temperature: number;
  humidity: number;
}

export interface Alert {
  id: string;
  parameter: 'Temperature' | 'Humidity';
  value: number;
  threshold: number;
  status: 'Critical' | 'Warning' | 'Safe';
  timestamp: string;
}

export type ViewType = 'dashboard' | 'temperature' | 'humidity' | 'alerts' | 'records';
