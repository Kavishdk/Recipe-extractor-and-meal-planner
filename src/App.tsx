import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ExtractPage from './components/ExtractPage';
import HistoryPage from './components/HistoryPage';
import MealPlanner from './components/MealPlanner';

export default function App() {
  const [activeTab, setActiveTab] = useState('extract');

  const renderContent = () => {
    switch (activeTab) {
      case 'extract':
        return <ExtractPage />;
      case 'history':
        return <HistoryPage />;
      case 'planner':
        return <MealPlanner />;
      default:
        return <ExtractPage />;
    }
  };

  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'extract': return 'Extract New Recipe';
      case 'history': return 'Recipe History Log';
      case 'planner': return 'Meal Planner & Shopping';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 font-sans text-slate-800">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-grow flex flex-col h-full overflow-hidden">
        <Header title={getHeaderTitle()} />
        
        <main className="p-6 lg:p-8 flex-grow overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

