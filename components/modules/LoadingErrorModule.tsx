import React, { useState } from 'react';
import { Droplets, Layers, ArrowUp, AlertTriangle, CheckCircle } from 'lucide-react';

const LoadingErrorModule: React.FC = () => {
  const [method, setMethod] = useState<'correct' | 'incorrect' | null>(null);

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Visual Simulation */}
      <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-8 relative overflow-hidden min-h-[450px] flex flex-col items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')]">
        
        <div className="absolute top-6 left-6 z-10">
          <h2 className="text-2xl font-display font-bold text-slate-900">血球计数板加样顺序模拟</h2>
          <p className="text-slate-500 text-sm mt-1">模拟“先加液后盖片”对计数室体积的影响。</p>
        </div>

        {method === 'incorrect' && (
             <div className="absolute top-6 right-6 z-10 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse">
                <AlertTriangle size={14} /> 错误操作
             </div>
        )}
        {method === 'correct' && (
             <div className="absolute top-6 right-6 z-10 bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <CheckCircle size={14} /> 正确操作
             </div>
        )}

        {/* Side View Diagram */}
        <div className="relative w-3/4 h-40 mt-10 flex items-end justify-center">
            {/* Labels */}
            <span className="absolute top-0 left-0 text-xs font-mono text-slate-400">SIDE VIEW (Cross-Section)</span>

            {/* Base Slide */}
            <div className="w-full h-6 bg-slate-300 rounded-b border border-slate-400 relative z-0"></div>
            
            {/* The Liquid */}
            <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 bg-blue-400/30 border-blue-400/50 transition-all duration-700 z-10
                ${method === 'incorrect' 
                  ? 'w-1/2 h-24 rounded-t-full border-t-2 scale-y-100 origin-bottom'  // Bulge
                  : method === 'correct' 
                    ? 'w-2/3 h-2 border-none' // Flat capillary
                    : 'w-0 h-0 opacity-0'
                }
            `}>
                {method === 'incorrect' && (
                     <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-primary-700 font-bold text-xs bg-white/80 px-2 py-1 rounded shadow-sm">液滴隆起</span>
                     </div>
                )}
            </div>

            {/* The Cover Slip */}
            <div className={`absolute w-2/3 h-1 bg-slate-400/80 border border-slate-500 transition-all duration-700 z-20 shadow-md
                ${method === 'incorrect' 
                  ? 'bottom-[96px] -rotate-2' // Floating high
                  : 'bottom-[10px]' // Sitting flat (with small gap for liquid)
                }
            `}></div>

            {/* Measuring Arrow */}
            {method === 'incorrect' && (
                <div className="absolute right-10 bottom-20 flex flex-col items-center animate-bounce">
                    <span className="text-red-500 font-bold text-lg">+25%</span>
                    <ArrowUp className="text-red-500" size={32} />
                </div>
            )}
        </div>

        {/* Controls */}
        <div className="flex gap-6 mt-16 z-20">
           <button 
             onClick={() => setMethod('incorrect')}
             className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 w-40 ${method === 'incorrect' ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200' : 'border-slate-200 bg-white hover:border-slate-300'}`}
           >
              <div className="p-2 bg-slate-100 rounded-full"><Droplets className="text-blue-500" /></div>
              <div className="text-center">
                 <div className="text-sm font-bold text-slate-800">先加液</div>
                 <div className="text-xs text-slate-500">后盖片</div>
              </div>
           </button>

           <button 
             onClick={() => setMethod('correct')}
             className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 w-40 ${method === 'correct' ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200' : 'border-slate-200 bg-white hover:border-slate-300'}`}
           >
              <div className="p-2 bg-slate-100 rounded-full"><Layers className="text-slate-600" /></div>
              <div className="text-center">
                 <div className="text-sm font-bold text-slate-800">先盖片</div>
                 <div className="text-xs text-slate-500">后吸液</div>
              </div>
           </button>
        </div>
      </div>

      {/* Analysis Panel */}
      <div className="lg:col-span-4 space-y-6">
        <div className={`rounded-xl p-6 border-l-4 shadow-sm ${method === 'incorrect' ? 'bg-white border-red-500 border shadow-red-50' : method === 'correct' ? 'bg-white border-green-500 border shadow-green-50' : 'bg-white border-slate-200 border'}`}>
            <h3 className="font-bold text-lg text-slate-900 mb-3 flex items-center gap-2">
                <AlertTriangle className={method === 'incorrect' ? 'text-red-500' : 'text-slate-400'} size={20} />
                操作分析
            </h3>
            
            {method === 'incorrect' ? (
                <>
                    <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                        您选择了“先加液，后盖片”。菌液的表面张力形成液面隆起，将轻薄的盖玻片顶起，导致计数室实际深度大于标准的0.1mm。
                    </p>
                    <div className="space-y-3 bg-slate-50 p-4 rounded-lg">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">计数室深度</span>
                            <span className="font-mono text-red-600 font-bold">&gt; 0.1mm</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">体积误差</span>
                            <span className="font-mono text-red-600 font-bold">+25%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-1.5 mt-1">
                            <div className="bg-red-500 h-1.5 rounded-full w-[125%] relative max-w-full"></div>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400">
                             <span>Standard</span>
                             <span className="text-red-500">Current</span>
                        </div>
                    </div>
                </>
            ) : method === 'correct' ? (
                <>
                     <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                        正确！先放置盖玻片，再将移液枪头抵住盖玻片边缘，利用<span className="font-bold text-primary-600">毛细现象</span>自动吸入菌液，确保液体厚度严格控制在0.1mm。
                    </p>
                    <div className="flex items-center gap-2 text-green-600 text-sm font-bold bg-green-50 p-3 rounded-lg">
                        <CheckCircle size={16} /> 计数结果准确
                    </div>
                </>
            ) : (
                <p className="text-sm text-slate-400 text-center py-4">请选择左侧的操作顺序进行模拟。</p>
            )}
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
            <h4 className="font-bold text-primary-700 mb-2 text-sm uppercase">Key Takeaway</h4>
            <ul className="list-disc list-inside text-sm text-slate-700 space-y-2">
                <li>计数板的精确体积依赖于盖玻片的重力与液体的毛细作用平衡。</li>
                <li>多余的液体会抬升盖玻片，导致严重的正偏差。</li>
            </ul>
        </div>
      </div>
    </div>
  );
};

export default LoadingErrorModule;