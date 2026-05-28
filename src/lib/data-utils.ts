import { StorageRecord, Alert } from '../types';
import { format } from 'date-fns';

export const processData = (records: StorageRecord[]) => {
  if (records.length === 0) return null;

  const temps = records.map(r => r.temperature);
  const hums = records.map(r => r.humidity);

  const avgTemp = temps.reduce((a, b) => a + b, 0) / temps.length;
  const avgHum = hums.reduce((a, b) => a + b, 0) / hums.length;
  const maxTemp = Math.max(...temps);
  const minTemp = Math.min(...temps);
  const maxHum = Math.max(...hums);
  const minHum = Math.min(...hums);

  const alerts: Alert[] = records.flatMap(r => {
    const recordAlerts: Alert[] = [];
    
    // Temperature Thresholds
    if (r.temperature > 8) {
      recordAlerts.push({
        id: `ALT-T-${r.id}`,
        parameter: 'Temperature',
        value: r.temperature,
        threshold: 8,
        status: r.temperature > 10 ? 'Critical' : 'Warning',
        timestamp: r.timestamp
      });
    }

    // Humidity Thresholds
    if (r.humidity > 80) {
      recordAlerts.push({
        id: `ALT-H-${r.id}`,
        parameter: 'Humidity',
        value: r.humidity,
        threshold: 80,
        status: r.humidity > 90 ? 'Critical' : 'Warning',
        timestamp: r.timestamp
      });
    }

    return recordAlerts;
  });

  return {
    avgTemp,
    avgHum,
    maxTemp,
    minTemp,
    maxHum,
    minHum,
    totalRecords: records.length,
    alerts,
    lastUpdated: records[records.length - 1].timestamp
  };
};

export const exportToCSV = (data: any[], filename: string) => {
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => JSON.stringify(row[header])).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
