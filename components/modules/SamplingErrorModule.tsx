import React, { useState } from 'react';
import { Microscope, Info, AlertCircle, CheckCircle2 } from 'lucide-react';

const GRID_CELLS = Array.from({ length: 16 });

const SamplingErrorModule: React.FC = () => {
  const [isShaken, setIsShaken] = useState(false);
  const [samplingPosition, setSamplingPosition] = useState<'top' | 'bottom' | null>(null);

  const getResultAnalysis = () => {
    if (isShaken) {
      return {
        count: 156,
        deviation: 0,
        status: 'correct',
        message: '取样前充分摇匀，酵母菌分布均匀，计数结果准确反映种群密度。',
        color: 'text-green-600',
        barColor: 'bg-green-500'
      };
    }
    if (samplingPosition === 'top') {
      return {
        count: 45,
        deviation: -70,
        status: 'error',
        message: '未摇匀直接从上层取样。由于酵母菌沉降，上层细胞密度极低，导致结果严重偏低。',
        color: 'text-orange-500',
        barColor: 'bg-orange-500'
      };
    }
    if (samplingPosition === 'bottom') {
      return {
        count: 280,
        deviation: 80,
        status: 'error',
        message: '未摇匀从底层取样。底部沉积了大量沉降的酵母菌，导致结果严重偏高。',
        color: 'text-red-500',
        barColor: 'bg-red-500'
      };
    }
    return null;
  };

  const result = getResultAnalysis();

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left: Simulation Area */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="bg-slate-50 rounded-xl p-8 w-full border border-slate-200 flex flex-col items-center relative min-h-[400px]">
          
          {/* Controls */}
          <div className="flex bg-white rounded-lg p-1 shadow-sm border border-slate-200 mb-8 z-20">
            <button
              onClick={() => { setIsShaken(false); setSamplingPosition(null); }}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-all ${!isShaken ? 'bg-slate-800 text-white shadow' : 'text-slate-500 hover:text-slate-900'}`}
            >
              静置状态 (Static)
            </button>
            <button
              onClick={() => { setIsShaken(true); setSamplingPosition('top'); }} // Auto sample for shaken to simplify
              className={`px-4 py-2 text-xs font-medium rounded-md transition-all ${isShaken ? 'bg-primary-600 text-white shadow' : 'text-slate-500 hover:text-slate-900'}`}
            >
              振荡摇匀 (Shaken)
            </button>
          </div>

          {/* Flask Visualization */}
          <div className="relative w-40 h-52 group cursor-pointer z-10">
            {/* Flask Neck */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-14 bg-white/40 border-x-2 border-slate-300 backdrop-blur-sm z-10"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-3 bg-slate-200 border border-slate-300 rounded-sm z-10"></div>
            
            {/* Flask Body */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full border-2 border-slate-300 bg-white/20 shadow-inner overflow-hidden">
               {/* Liquid */}
               <div className={`absolute bottom-0 left-0 w-full h-32 transition-all duration-1000 ${
                 isShaken 
                  ? 'bg-amber-100 opacity-90' // Uniform
                  : 'bg-gradient-to-b from-amber-50/20 via-amber-100/40 to-amber-600/80' // Gradient Sediment
               }`}>
                  {/* Particles */}
                  {isShaken ? (
                    // Uniform particles
                    <div className="absolute inset-0 opacity-50 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                  ) : (
                    // Sediment particles
                     <>
                      <div className="absolute bottom-0 w-full h-8 bg-amber-600/50 blur-md"></div>
                      <div className="absolute bottom-2 left-10 w-2 h-2 rounded-full bg-amber-700 opacity-60"></div>
                      <div className="absolute bottom-4 left-20 w-3 h-3 rounded-full bg-amber-700 opacity-60"></div>
                     </>
                  )}
               </div>
            </div>

            {/* Interaction Points (Only visible if not shaken) */}
            {!isShaken && (
              <>
                <button 
                  onClick={() => setSamplingPosition('top')}
                  className="absolute top-20 left-1/2 -translate-x-1/2 z-30 bg-white/90 hover:bg-primary-600 hover:text-white text-primary-600 text-[10px] font-bold py-1 px-3 rounded-full shadow-lg border border-primary-100 transition-all hover:scale-105 active:scale-95 flex items-center gap-1"
                >
                  <span className="material-icons text-[10px]">colorize</span> 取样上层
                </button>
                <button 
                  onClick={() => setSamplingPosition('bottom')}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 bg-white/90 hover:bg-primary-600 hover:text-white text-primary-600 text-[10px] font-bold py-1 px-3 rounded-full shadow-lg border border-primary-100 transition-all hover:scale-105 active:scale-95 flex items-center gap-1"
                >
                  <span className="material-icons text-[10px]">colorize</span> 取样底层
                </button>
              </>
            )}
             {isShaken && (
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-primary-600/90 text-white text-[10px] font-bold py-1 px-3 rounded-full shadow-lg pointer-events-none">
                    混合均匀
                 </div>
             )}
          </div>
          
           <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-3 flex gap-3 text-xs text-amber-800 w-full">
            <Info size={16} className="shrink-0 text-amber-600" />
            <p>提示：静置一段时间后，酵母菌会因重力作用沉降。请尝试在不同状态和位置取样。</p>
          </div>
        </div>
      </div>

      {/* Right: Analysis & Microscope View */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        {/* Microscope View */}
        <div className="bg-slate-900 rounded-xl p-6 relative overflow-hidden min-h-[300px] flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black opacity-80"></div>
            
            {/* The circular view */}
            <div className="relative w-64 h-64 rounded-full border-4 border-slate-700 bg-white overflow-hidden shadow-2xl">
                 <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 divide-x divide-y divide-slate-200 opacity-30 pointer-events-none">
                    {GRID_CELLS.map((_, i) => <div key={i}></div>)}
                 </div>
                 
                 {/* Cells Simulation */}
                 {result ? (
                   <div className="absolute inset-0">
                      {new Array(Math.floor(result.count / 10)).fill(0).map((_, i) => (
                        <div 
                          key={i}
                          className="absolute w-3 h-3 rounded-full bg-slate-400/80 border border-slate-500"
                          style={{
                            top: `${Math.random() * 90}%`,
                            left: `${Math.random() * 90}%`
                          }}
                        ></div>
                      ))}
                   </div>
                 ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-xs font-medium">
                        请选择左侧取样点
                    </div>
                 )}
            </div>
            
            <div className="absolute top-4 left-4 flex items-center gap-2 text-white/80">
                <Microscope size={18} />
                <span className="text-xs font-mono uppercase">Micro-View (400x)</span>
            </div>
        </div>

        {/* Data Analysis Panel */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
             <div className="flex items-center justify-between mb-4">
               <h3 className="font-bold text-slate-800 flex items-center gap-2">
                 <AlertCircle size={20} className={result?.status === 'error' ? 'text-red-500' : 'text-slate-400'} />
                 数据偏差分析
               </h3>
               {result && (
                 <span className={`text-xs font-bold px-2 py-1 rounded ${result.status === 'correct' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {result.status === 'correct' ? '操作正确' : '偏差显著'}
                 </span>
               )}
             </div>

             {result ? (
               <div className="space-y-4">
                  <div className="flex justify-between items-end">
                      <span className="text-sm text-slate-500">视野细胞数</span>
                      <span className="text-2xl font-bold text-slate-900">{result.count}</span>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                       <span className="text-slate-500">偏差率 (Deviation)</span>
                       <span className={`font-bold ${result.color}`}>
                         {result.deviation > 0 ? '+' : ''}{result.deviation}%
                       </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
                       {/* Center point is 50% */}
                       <div className="w-1/2 h-full border-r border-slate-300 bg-transparent relative">
                          {result.deviation < 0 && (
                             <div className={`absolute right-0 h-full ${result.barColor}`} style={{ width: `${Math.abs(result.deviation)}%`}}></div>
                          )}
                       </div>
                       <div className="w-1/2 h-full bg-transparent relative">
                          {result.deviation > 0 && (
                             <div className={`absolute left-0 h-full ${result.barColor}`} style={{ width: `${result.deviation}%`}}></div>
                          )}
                       </div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                        <span>-100%</span>
                        <span>0% (Standard)</span>
                        <span>+100%</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    {result.message}
                  </p>
               </div>
             ) : (
                <div className="text-center py-8 text-slate-400 text-sm">
                   等待取样操作...
                </div>
             )}
        </div>
      </div>
    </div>
  );
};

export default SamplingErrorModule;