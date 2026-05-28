import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Thermometer, ArrowDownRight, ArrowUpRight, Clock, Download } from 'lucide-react';
import { StorageRecord } from '../../types';
import { format } from 'date-fns';
import { motion } from 'motion/react';
import { exportToCSV } from '../../lib/data-utils';

interface TemperatureViewProps {
  data: StorageRecord[];
  stats: any;
}

export const TemperatureView: React.FC<TemperatureViewProps> = ({ data, stats }) => {
  const chartData = data.map(r => ({
    ...r,
    time: format(new Date(r.timestamp), 'HH:mm')
  }));

  const handleExport = () => {
    exportToCSV(data.map(r => ({
      Timestamp: format(new Date(r.timestamp), 'yyyy-MM-dd HH:mm:ss'),
      'Temperature (°C)': r.temperature
    })), 'Temperature_Report.csv');
  };

  const metrics = [
    { title: 'Average', value: `${stats.avgTemp.toFixed(1)}°C`, icon: <Thermometer />, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { title: 'Minimum', value: `${stats.minTemp.toFixed(1)}°C`, icon: <ArrowDownRight />, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { title: 'Maximum', value: `${stats.maxTemp.toFixed(1)}°C`, icon: <ArrowUpRight />, color: 'text-orange-500', bg: 'bg-orange-50' },
    { title: 'Last Updated', value: format(new Date(stats.lastUpdated), 'HH:mm'), icon: <Clock />, color: 'text-blue-500', bg: 'bg-blue-50' }
  ];

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Temperature Analysis</h2>
          <p className="text-slate-500 text-sm mt-1">24-hour thermal stability report</p>
        </div>
        <button 
          onClick={handleExport}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h4 className="font-bold text-slate-900 mb-8">Thermal Trend Line</h4>
        <div className="h-[450px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94A3B8' }} interval={6} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94A3B8' }} unit="°C" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Area 
                type="monotone" 
                dataKey="temperature" 
                stroke="#3B82F6" 
                strokeWidth={3} 
                fill="url(#tempGradient)"
                dot={{ r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4"
          >
            <div className={`w-12 h-12 ${m.bg} ${m.color} rounded-xl flex items-center justify-center`}>
              {React.cloneElement(m.icon as React.ReactElement, { className: 'w-6 h-6' })}
            </div>
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest leading-none mb-1">{m.title}</p>
              <p className={`text-xl font-black ${m.color}`}>{m.value}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
