import React from 'react';
import { AlertTriangle, ShieldCheck, Info, BellRing } from 'lucide-react';
import { Alert } from '../../types';
import { format } from 'date-fns';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface AlertsViewProps {
  alerts: Alert[];
}

export const AlertsView: React.FC<AlertsViewProps> = ({ alerts }) => {
  const critical = alerts.filter(a => a.status === 'Critical').length;
  const warnings = alerts.filter(a => a.status === 'Warning').length;
  const safe = 6 - (critical + warnings); // Mocking some safe zones for the summary

  const summary = [
    { title: 'Critical Alerts', count: critical, color: 'text-red-600', bg: 'bg-red-50', icon: <BellRing /> },
    { title: 'Warning Alerts', count: warnings, color: 'text-orange-600', bg: 'bg-orange-50', icon: <AlertTriangle /> },
    { title: 'Safe Conditions', count: Math.max(0, safe), color: 'text-emerald-600', bg: 'bg-emerald-50', icon: <ShieldCheck /> },
    { title: 'Total Events', count: alerts.length, color: 'text-blue-600', bg: 'bg-blue-50', icon: <Info /> }
  ];

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Incident Monitoring</h2>
        <p className="text-slate-500 text-sm mt-1">Automatic threshold violation logging</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {summary.map((s, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
          >
            <div className={`w-10 h-10 ${s.bg} ${s.color} rounded-xl flex items-center justify-center mb-4`}>
              {React.cloneElement(s.icon as React.ReactElement, { className: 'w-5 h-5' })}
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest leading-none mb-2">{s.title}</p>
            <p className={`text-3xl font-black ${s.color}`}>{s.count}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h4 className="font-bold text-slate-900">Alert History Log</h4>
          <span className="text-[10px] bg-white border border-slate-200 px-2 py-1 rounded text-slate-500 font-bold uppercase">System Auth</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Parameter</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Value</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Threshold</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {alerts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic text-sm">No alerts detected in current session.</td>
                </tr>
              ) : (
                alerts.map((alert, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-slate-500 font-medium">#{alert.id.split('-').pop()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          alert.parameter === 'Temperature' ? "bg-blue-500" : "bg-emerald-500"
                        )} />
                        <span className="text-sm font-semibold text-slate-700">{alert.parameter}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">
                      {alert.value}{alert.parameter === 'Temperature' ? '°C' : '%'}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                      &gt; {alert.threshold}{alert.parameter === 'Temperature' ? '°C' : '%'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                        alert.status === 'Critical' ? "bg-red-50 text-red-600 border border-red-100" : "bg-orange-50 text-orange-600 border border-orange-100"
                      )}>
                        {alert.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                      {format(new Date(alert.timestamp), 'MMM dd, yyyy HH:mm:ss')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
