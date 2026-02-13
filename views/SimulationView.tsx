import React, { useState } from 'react';
import { SimulationModule } from '../types';
import SamplingErrorModule from '../components/modules/SamplingErrorModule';
import LoadingErrorModule from '../components/modules/LoadingErrorModule';
import StainingModule from '../components/modules/StainingModule';
import { RotateCcw, Download } from 'lucide-react';

const SimulationView: React.FC = () => {
  const [activeModule, setActiveModule] = useState<SimulationModule>(SimulationModule.SAMPLING);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center text-sm text-slate-500 mb-1">
            <span>模拟实验</span>
            <span className="mx-2">/</span>
            <span>酵母种群数量探究</span>
            <span className="mx-2">/</span>
            <span className="text-primary-600 font-medium">误差分析实验室</span>
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">实验误差交互模拟</h1>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors shadow-sm text-sm font-medium">
             <RotateCcw size={16} />
             重置实验
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20 text-sm font-medium">
             <Download size={16} />
             导出报告
           </button>
        </div>
      </div>

      {/* Module Navigation Tabs */}
      <div className="border-b border-slate-200 bg-white rounded-t-xl px-2">
        <div className="flex space-x-8 overflow-x-auto no-scrollbar">
          {[
            { id: SimulationModule.SAMPLING, label: '01 取样操作误差' },
            { id: SimulationModule.LOADING, label: '02 计数工具操作' },
            { id: SimulationModule.STAINING, label: '03 样本处理误差' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveModule(tab.id)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeModule === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-b-xl rounded-tr-xl shadow-sm border border-slate-200 border-t-0 min-h-[600px] p-1">
        {activeModule === SimulationModule.SAMPLING && <SamplingErrorModule />}
        {activeModule === SimulationModule.LOADING && <LoadingErrorModule />}
        {activeModule === SimulationModule.STAINING && <StainingModule />}
      </div>
    </div>
  );
};

export default SimulationView;