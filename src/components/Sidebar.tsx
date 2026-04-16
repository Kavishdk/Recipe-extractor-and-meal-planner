import { Search, History, Calendar, ShoppingCart } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'extract', label: 'Extract Recipe', icon: Search },
    { id: 'history', label: 'History Log', icon: History },
    { id: 'planner', label: 'Meal Planner', icon: Calendar },
  ];

  return (
    <nav className="w-[240px] bg-slate-800 text-white flex flex-col py-6 shrink-0 h-full">
      <div className="px-6 pb-8 text-xl font-bold tracking-tight text-blue-500 flex items-center gap-2.5">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-base">
          R
        </div>
        RecipePro
      </div>

      <div className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-6 py-3 flex items-center gap-3 text-sm font-medium transition-all w-full text-left ${isActive
                  ? 'bg-slate-700 text-white border-r-4 border-blue-500'
                  : 'text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>


    </nav>
  );
}
