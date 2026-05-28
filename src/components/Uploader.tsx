import React, { useCallback } from 'react';
import { Upload, Database, FileText } from 'lucide-react';
import Papa from 'papaparse';
import { StorageRecord } from '../types';
import { generateSampleData } from './SampleData';
import { motion } from 'motion/react';

interface UploaderProps {
  onDataLoaded: (data: StorageRecord[]) => void;
}

export const Uploader: React.FC<UploaderProps> = ({ onDataLoaded }) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type === 'application/json') {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const json = JSON.parse(event.target?.result as string);
          onDataLoaded(json as StorageRecord[]);
        } catch (err) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    } else if (file.name.endsWith('.csv')) {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        complete: (results) => {
          const mapped = results.data.map((row: any, idx: number) => ({
            id: row.id || `CSV-${idx}`,
            timestamp: row.Timestamp || row.timestamp || new Date().toISOString(),
            temperature: row.Temperature || row.temperature || 0,
            humidity: row.Humidity || row.humidity || 0,
          }));
          onDataLoaded(mapped as StorageRecord[]);
        },
      });
    }
  };

  const handleUseSampleData = () => {
    onDataLoaded(generateSampleData());
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-2xl shadow-xl shadow-slate-200/60 p-10 border border-slate-100"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Database className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Frost Track</h1>
          <p className="text-slate-500 text-sm">Upload your dataset to begin monitoring</p>
        </div>

        <label className="group relative block w-full aspect-video border-2 border-dashed border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50/30 transition-all cursor-pointer mb-6">
          <input 
            type="file" 
            className="hidden" 
            accept=".csv,.json"
            onChange={handleFileUpload}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6 text-slate-400 group-hover:text-blue-500" />
            </div>
            <p className="text-sm font-medium text-slate-700">Drop files here or click to upload</p>
            <p className="text-xs text-slate-400 mt-1">Supports CSV or JSON</p>
          </div>
        </label>

        <div className="space-y-3">
          <button 
            onClick={handleUseSampleData}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-lg shadow-blue-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4" />
            Use Sample Data
          </button>
          
          <div className="flex items-center gap-4 py-2">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Recommended format</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>
          
          <div className="bg-slate-50 rounded-lg p-3 text-[11px] text-slate-500 font-mono">
            Columns: Timestamp, Temperature, Humidity
          </div>
        </div>
      </motion.div>
    </div>
  );
};
