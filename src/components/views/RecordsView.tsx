import React, { useState, useMemo } from 'react';
import { Calendar, Search, Download, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { StorageRecord } from '../../types';
import { format, isWithinInterval, parseISO } from 'date-fns';
import { cn } from '../../lib/utils';
import { exportToCSV } from '../../lib/data-utils';

interface RecordsViewProps {
  data: StorageRecord[];
}

export const RecordsView: React.FC<RecordsViewProps> = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const filteredData = useMemo(() => {
    return data.filter(r => {
      const matchesSearch = r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            format(new Date(r.timestamp), 'yyyy-MM-dd HH:mm').includes(searchTerm);
      
      let matchesDate = true;
      if (dateFrom && dateTo) {
        const date = new Date(r.timestamp);
        matchesDate = isWithinInterval(date, {
          start: new Date(dateFrom),
          end: new Date(dateTo)
        });
      }
      return matchesSearch && matchesDate;
    });
  }, [data, searchTerm, dateFrom, dateTo]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleExport = () => {
    exportToCSV(filteredData.map(r => ({
      ID: r.id,
      Timestamp: format(new Date(r.timestamp), 'yyyy-MM-dd HH:mm:ss'),
      Temperature: r.temperature,
      Humidity: r.humidity,
      Status: r.temperature > 8 || r.humidity > 80 ? (r.temperature > 10 ? 'Critical' : 'Warning') : 'Safe'
    })), 'Full_Records_Log.csv');
  };

  const getStatusColor = (temp: number, hum: number) => {
    if (temp > 10 || hum > 90) return 'text-red-500';
    if (temp > 8 || hum > 80) return 'text-orange-500';
    return 'text-emerald-500';
  };

  const getStatusBadge = (temp: number, hum: number) => {
    if (temp > 10 || hum > 90) return <span className="px-2 py-0.5 rounded bg-red-50 text-red-600 text-[10px] font-black border border-red-100">CRITICAL</span>;
    if (temp > 8 || hum > 80) return <span className="px-2 py-0.5 rounded bg-orange-50 text-orange-600 text-[10px] font-black border border-orange-100">WARNING</span>;
    return <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 text-[10px] font-black border border-emerald-100">SAFE</span>;
  };

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Environmental Records</h2>
        <p className="text-slate-500 text-sm mt-1">Full historical audit log of storage sensors</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block">Search Logs</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by ID or timestamp..." 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="w-40">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block">From Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="date" 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
          </div>

          <div className="w-40">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block">To Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="date" 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
          </div>

          <button 
            onClick={() => { setDateFrom(''); setDateTo(''); setSearchTerm(''); }}
            className="px-4 py-2 text-slate-500 hover:text-slate-900 font-bold text-sm transition-colors"
          >
            Clear Filters
          </button>

          <button 
            onClick={handleExport}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 transition-all flex items-center gap-2 ml-auto"
          >
            <Download className="w-4 h-4" />
            Export Results
          </button>
        </div>

        <div className="overflow-x-auto border border-slate-100 rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Temperature (°C)</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Humidity (%)</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {paginatedData.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{row.id}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">
                    {format(new Date(row.timestamp), 'MMM dd, yyyy HH:mm:ss')}
                  </td>
                  <td className={cn("px-6 py-4 text-sm font-black", getStatusColor(row.temperature, row.humidity))}>
                    {row.temperature.toFixed(1)}°C
                  </td>
                  <td className={cn("px-6 py-4 text-sm font-black", getStatusColor(row.temperature, row.humidity))}>
                    {row.humidity.toFixed(1)}%
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(row.temperature, row.humidity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <p className="text-xs text-slate-400 font-medium tracking-tight">
            Showing <span className="font-bold text-slate-600">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-bold text-slate-600">{Math.min(currentPage * itemsPerPage, filteredData.length)}</span> of <span className="font-bold text-slate-600">{filteredData.length}</span> records
          </p>
          <div className="flex items-center gap-1">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-30 hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[...Array(Math.min(5, totalPages))].map((_, i) => {
              const pageNum = i + 1; // Simplistic pagination logic for demo
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={cn(
                    "w-8 h-8 rounded-lg text-xs font-bold transition-all",
                    currentPage === pageNum 
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200" 
                      : "text-slate-400 hover:bg-slate-50"
                  )}
                >
                  {pageNum}
                </button>
              );
            })}
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-30 hover:bg-slate-50 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
