import { useState, useMemo } from 'react';
import { StorageRecord, ViewType } from './types';
import { Uploader } from './components/Uploader';
import { DashboardLayout } from './components/DashboardLayout';
import { DashboardView } from './components/views/DashboardView';
import { TemperatureView } from './components/views/TemperatureView';
import { HumidityView } from './components/views/HumidityView';
import { AlertsView } from './components/views/AlertsView';
import { RecordsView } from './components/views/RecordsView';
import { processData } from './lib/data-utils';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [data, setData] = useState<StorageRecord[] | null>(null);
  const [activeView, setActiveView] = useState<ViewType>('dashboard');

  const stats = useMemo(() => {
    if (!data) return null;
    return processData(data);
  }, [data]);

  const handleLogout = () => {
    setData(null);
    setActiveView('dashboard');
  };

  if (!data || !stats) {
    return <Uploader onDataLoaded={(loadedData) => setData(loadedData)} />;
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView data={data} stats={stats} />;
      case 'temperature':
        return <TemperatureView data={data} stats={stats} />;
      case 'humidity':
        return <HumidityView data={data} stats={stats} />;
      case 'alerts':
        return <AlertsView alerts={stats.alerts} />;
      case 'records':
        return <RecordsView data={data} />;
      default:
        return <DashboardView data={data} stats={stats} />;
    }
  };

  return (
    <DashboardLayout 
      activeView={activeView} 
      onViewChange={setActiveView}
      onLogout={handleLogout}
      stats={stats}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeView}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="min-h-full"
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>
    </DashboardLayout>
  );
}
