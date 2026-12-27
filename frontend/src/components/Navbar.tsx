import React from 'react';
import { 
  Sprout, 
  Cpu, 
  UploadCloud, 
  BarChart3, 
  History, 
  BookOpen, 
  Activity, 
  Layers
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  backendOnline: boolean;
  simulatorName: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  backendOnline,
  simulatorName,
}) => {
  const navItems = [
    { id: 'home', label: 'Home Dashboard', icon: Sprout },
    { id: 'upload', label: 'Image Upload', icon: UploadCloud },
    { id: 'detect', label: 'Disease Detection', icon: Activity },
    { id: 'circuit', label: 'Quantum Circuit', icon: Cpu },
    { id: 'comparison', label: 'Model Comparison', icon: BarChart3 },
    { id: 'history', label: 'Prediction History', icon: History },
    { id: 'about', label: 'About Project', icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Academic Title */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActiveTab('home')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-agri-600 to-quantum-600 flex items-center justify-center text-white shadow-md shadow-agri-600/20 group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg text-slate-900 tracking-tight">AgriQuantum</span>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-quantum-100 text-quantum-700 border border-quantum-200">
                  M.Tech Research
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Hybrid QML Crop Disease Detection</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-agri-50 text-agri-700 border border-agri-200 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-agri-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Backend Status Badge */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full text-xs font-medium border bg-white shadow-xs">
              <span className="relative flex h-2 w-2">
                {backendOnline ? (
                  <>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </>
                ) : (
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                )}
              </span>
              <span className={backendOnline ? 'text-emerald-700' : 'text-amber-700'}>
                {backendOnline ? 'FastAPI Live' : 'Demo / Standalone'}
              </span>
              <span className="text-[10px] text-slate-400 border-l pl-1.5 border-slate-200 hidden sm:inline">
                {simulatorName}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile / Compact Navigation Bar */}
        <div className="lg:hidden flex overflow-x-auto py-2 space-x-1 scrollbar-none border-t border-slate-100">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs whitespace-nowrap font-medium transition-all ${
                  isActive
                    ? 'bg-agri-600 text-white'
                    : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
