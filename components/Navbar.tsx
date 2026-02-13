import React from 'react';
import { AppView } from '../types';
import { Microscope, HelpCircle, UserCircle } from 'lucide-react';

interface NavbarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { label: '首页', view: AppView.HOME },
    { label: '理论基础', view: AppView.THEORY },
    { label: '模拟实验', view: AppView.SIMULATION },
    { label: '关于', view: AppView.ABOUT },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onViewChange(AppView.HOME)}>
            <div className="bg-primary-600 text-white p-1.5 rounded-lg">
                <Microscope size={20} />
            </div>
            <span className="font-display font-bold text-slate-800 tracking-tight hidden sm:block">
              BioLab <span className="text-primary-600">Sim</span>
            </span>
          </div>

          {/* Center Links */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => onViewChange(item.view)}
                className={`px-1 py-5 text-sm font-medium transition-colors border-b-2 ${
                  currentView === item.view
                    ? 'text-primary-600 border-primary-600'
                    : 'text-slate-500 border-transparent hover:text-primary-600 hover:border-primary-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-slate-100 rounded-full transition-colors">
                <HelpCircle size={20} />
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-300 transition-colors">
                S
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;