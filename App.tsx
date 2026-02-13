import React, { useState } from 'react';
import { AppView } from './types';
import Navbar from './components/Navbar';
import HomeView from './views/HomeView';
import SimulationView from './views/SimulationView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <HomeView onStartExperiment={() => setCurrentView(AppView.SIMULATION)} />;
      case AppView.SIMULATION:
        return <SimulationView />;
      default:
        return <div className="p-10 text-center text-slate-500">Page under construction</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary-500/20">
      <Navbar currentView={currentView} onViewChange={setCurrentView} />
      <main className="w-full">
        {renderView()}
      </main>
    </div>
  );
};

export default App;