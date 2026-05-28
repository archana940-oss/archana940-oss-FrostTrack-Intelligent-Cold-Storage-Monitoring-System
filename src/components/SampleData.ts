import { StorageRecord } from '../types';

export const generateSampleData = (): StorageRecord[] => {
  const records: StorageRecord[] = [];
  const baseDate = new Date('2025-05-07T00:00:00');

  for (let i = 0; i < 96; i++) { // 15-minute intervals for 24 hours
    const date = new Date(baseDate.getTime() + i * 15 * 60000);
    
    // Simulate some realistic temperature flux between 2.0 and 8.0
    // Sine wave + random noise
    const tempBase = 5 + Math.sin(i / 10) * 2;
    const temperature = Number((tempBase + (Math.random() - 0.5) * 0.5).toFixed(1));
    
    // Simulate humidity flux between 60% and 85%
    const humBase = 70 + Math.cos(i / 8) * 10;
    const humidity = Number((humBase + (Math.random() - 0.5) * 2).toFixed(1));

    records.push({
      id: `REC-${i + 1}`,
      timestamp: date.toISOString(),
      temperature,
      humidity
    });
  }

  return records;
};
