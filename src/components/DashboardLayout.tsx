import React from 'react';
import { 
  LayoutDashboard, 
  Thermometer, 
  Droplets, 
  AlertTriangle, 
  Database, 
  LogOut, 
  Snowflake,
  ChevronRight,
  User,
  Settings
} from 'lucide-react';
import { ViewType } from '../types';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
  badge?: string | number;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, onClick, badge }) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
      active 
        ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40" 
        : "text-slate-400 hover:text-white hover:bg-white/5"
    )}
  >
    <div className={cn(
      "transition-transform duration-200",
      active ? "scale-110" : "group-hover:scale-105"
    )}>
      {icon}
    </div>
    <span className="font-medium text-sm tracking-tight">{label}</span>
    {badge !== undefined && (
      <span className="ml-auto bg-red-500 text-[10px] text-white px-1.5 py-0.5 rounded-full font-bold">
        {badge}
      </span>
    )}
  </button>
);

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  onLogout: () => void;
  stats: any;
}

export const DashboardLayout: React.FC<LayoutProps> = ({ 
  children, 
  activeView, 
  onViewChange, 
  onLogout,
  stats
}) => {
  const menuItems = [
    { id: 'dashboard' as ViewType, label: 'Dashboard', icon: <LayoutDashboard className="w-[18px] h-[18px]" /> },
    { id: 'temperature' as ViewType, label: 'Temperature', icon: <Thermometer className="w-[18px] h-[18px]" /> },
    { id: 'humidity' as ViewType, label: 'Humidity', icon: <Droplets className="w-[18px] h-[18px]" /> },
    { id: 'alerts' as ViewType, label: 'Alerts', icon: <AlertTriangle className="w-[18px] h-[18px]" />, badge: stats?.alerts?.length },
    { id: 'records' as ViewType, label: 'Records', icon: <Database className="w-[18px] h-[18px]" /> },
  ];

  const viewTitles: Record<ViewType, string> = {
    dashboard: 'Dashboard Overview',
    temperature: 'Thermal Analysis',
    humidity: 'Atmospheric Data',
    alerts: 'Incident Logs',
    records: 'Historical Archives'
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-800 overflow-hidden">
      {/* Sidebar - Theme: #0B2240 */}
      <aside className="w-64 bg-[#0B2240] flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Snowflake className="w-6 h-6 text-blue-400" />
          </div>
          <span className="text-white font-bold text-sm leading-tight tracking-tight uppercase">
            Frost Track<br/>Monitoring
          </span>
        </div>

        <nav className="flex-1 px-4 mt-4 space-y-1">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activeView === item.id}
              onClick={() => onViewChange(item.id)}
              badge={item.badge}
            />
          ))}
        </nav>

        <div className="p-4 mt-auto space-y-4">
          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 font-black mb-2">Unit Status</div>
            <div className="text-xs text-white truncate mb-2 font-medium">Node-04 • Active</div>
            <button 
              onClick={onLogout}
              className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold rounded-lg transition-all"
            >
              Switch Dataset
            </button>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 transition-colors font-medium text-sm"
          >
            <LogOut className="w-[18px] h-[18px]" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div>
            <h1 className="text-lg font-bold text-slate-800">{viewTitles[activeView]}</h1>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">
              System Live • Facility Storage 04
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col text-right">
              <span className="text-xs font-bold text-slate-700">Admin Panel</span>
              <span className="text-[9px] text-green-600 flex items-center justify-end gap-1 font-black">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> SYSTEM ONLINE
              </span>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 text-slate-400">
              <User className="w-5 h-5" />
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto bg-[#F8FAFC]">
          {children}
        </div>

        {/* Footer Status Bar */}
        <footer className="h-10 bg-blue-50 border-t border-blue-100 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wide">
              System Status: All sensors are broadcasting normally
            </span>
          </div>
          <div className="text-[10px] text-blue-800 font-bold uppercase tracking-widest">
            Last Sync: <span className="text-blue-600">{stats ? format(new Date(stats.lastUpdated), 'dd MMM yyyy, HH:mm:ss') : '--:--'}</span>
          </div>
        </footer>
      </main>
    </div>
  );
};
