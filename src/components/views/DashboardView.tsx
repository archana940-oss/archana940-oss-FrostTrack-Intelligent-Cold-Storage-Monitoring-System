import React from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { Thermometer, Droplets, AlertTriangle, Database } from 'lucide-react';
import { StorageRecord } from '../../types';
import { format } from 'date-fns';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface MetricCardProps {
  title: string;
  value: string;
  label: string;
  icon: React.ReactNode;
  iconColor: string;
  valueColor: string;
  labelColor: string;
  delay?: number;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, label, icon, iconColor, valueColor, labelColor, delay = 0 }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay }}
    className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between"
  >
    <div className="flex items-center justify-between">
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</span>
      <div className={iconColor}>
        {React.cloneElement(icon as React.ReactElement, { size: 16 })}
      </div>
    </div>
    <div className="mt-1">
      <span className={cn("text-2xl font-black block tracking-tight", valueColor)}>{value}</span>
      <span className={cn("text-[9px] font-black uppercase tracking-wider block", labelColor)}>{label}</span>
    </div>
  </motion.div>
);

interface DashboardViewProps {
  data: StorageRecord[];
  stats: any;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ data, stats }) => {
  const chartData = data.map(r => ({
    ...r,
    time: format(new Date(r.timestamp), 'HH:mm')
  }));

  const recentAlerts = stats.alerts.slice(0, 3);

  return (
    <div className="p-6 grid grid-cols-4 grid-rows-6 gap-4 h-[calc(100vh-104px)] min-h-[600px]">
      {/* Top Row: Metrics */}
      <MetricCard 
        title="Avg Temperature" 
        value={`${stats.avgTemp.toFixed(1)}°C`} 
        label="Within Threshold"
        icon={<Thermometer />}
        iconColor="text-blue-500"
        valueColor="text-blue-600"
        labelColor="text-green-600"
        delay={0}
      />
      
      <MetricCard 
        title="Avg Humidity" 
        value={`${stats.avgHum.toFixed(1)}%`} 
        label="Optimal Level"
        icon={<Droplets />}
        iconColor="text-emerald-500"
        valueColor="text-emerald-600"
        labelColor="text-slate-500"
        delay={0.1}
      />

      <MetricCard 
        title="Total Alerts" 
        value={stats.alerts.length.toString().padStart(2, '0')} 
        label={stats.alerts.length > 0 ? "Review Required" : "System Safe"}
        icon={<AlertTriangle />}
        iconColor="text-red-500"
        valueColor="text-red-500"
        labelColor={stats.alerts.length > 0 ? "text-red-600 underline" : "text-green-600"}
        delay={0.2}
      />

      <MetricCard 
        title="Total Records" 
        value={stats.totalRecords.toLocaleString()} 
        label="24-Hour Period"
        icon={<Database />}
        iconColor="text-slate-400"
        valueColor="text-slate-700"
        labelColor="text-slate-500"
        delay={0.3}
      />

      {/* Middle Row: Charts */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="col-span-2 row-span-3 bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-tight">Temperature Trend (°C)</h3>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Active Log</span>
          </div>
        </div>
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="time" hide />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 600 }} unit="°" />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="temperature" 
                stroke="#2563EB" 
                strokeWidth={2.5}
                fillOpacity={1} 
                fill="url(#blueGrad)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between mt-2 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
          <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>23:59</span>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="col-span-2 row-span-3 bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-tight">Humidity Trend (%)</h3>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Active Log</span>
          </div>
        </div>
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16A34A" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#16A34A" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="time" hide />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 600 }} unit="%" />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="humidity" 
                stroke="#16A34A" 
                strokeWidth={2.5}
                fillOpacity={1} 
                fill="url(#greenGrad)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between mt-2 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
          <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>23:59</span>
        </div>
      </motion.div>

      {/* Bottom Row: Activity Snapshot */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="col-span-4 row-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
      >
        <div className="px-6 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-[10px] font-black text-slate-700 uppercase tracking-widest">System Activity Log</h3>
          <div className="text-[10px] font-bold text-blue-600 bg-white border border-slate-100 px-2 py-0.5 rounded uppercase tracking-wide">Live Feed</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-[9px] uppercase font-black tracking-widest">
              <tr>
                <th className="px-6 py-2">ID</th>
                <th className="px-6 py-2">Timestamp</th>
                <th className="px-6 py-2">Parameter</th>
                <th className="px-6 py-2">Value</th>
                <th className="px-6 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="text-xs font-semibold text-slate-600 divide-y divide-slate-50">
              {recentAlerts.length > 0 ? recentAlerts.map((alert: any) => (
                <tr key={alert.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-2 font-mono text-[10px]">#{alert.id.split('-').pop()}</td>
                  <td className="px-6 py-2 text-slate-500">{format(new Date(alert.timestamp), 'dd/MM/yyyy HH:mm:ss')}</td>
                  <td className="px-6 py-2">{alert.parameter}</td>
                  <td className={cn("px-6 py-2 font-black", alert.status === 'Critical' ? 'text-red-500' : 'text-orange-500')}>
                    {alert.value.toFixed(1)}{alert.parameter === 'Temperature' ? '°C' : '%'}
                  </td>
                  <td className="px-6 py-2">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full font-black text-[9px] uppercase tracking-wider border",
                      alert.status === 'Critical' ? "bg-red-50 text-red-600 border-red-100" : "bg-orange-50 text-orange-600 border-orange-100"
                    )}>
                      {alert.status}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-slate-400 font-medium italic">No recent critical events detected. Storage facility is operating within optimal ranges.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};
