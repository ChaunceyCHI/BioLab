import React, { useState } from 'react';
import { Eye, TrendingUp, AlertOctagon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const StainingModule: React.FC = () => {
  const [isStained, setIsStained] = useState(true);

  // Data Logic
  // Total cells: 8. Live: 5. Dead: 3.
  // If stained: Live=5 (transparent), Dead=3 (blue). Count = 5.
  // If unstained: All 8 look transparent. Count = 8.
  
  const chartData = [
    { name: 'Unstained Error', count: 8, type: 'Error' },
    { name: 'Actual Live', count: 5, type: 'Actual' },
  ];

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left: Microscope & Controls */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
          
          {/* Header Bar */}
          <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
             <div className="flex items-center gap-2 text-slate-700 font-bold">
                <Eye size={20} className="text-slate-400" />
                <h2>显微镜视野 (400x)</h2>
             </div>
             
             <label className="inline-flex items-center cursor-pointer">
                <span className="mr-3 text-sm font-medium text-slate-600">添加台盼蓝 (Add Trypan Blue)</span>
                <div className="relative">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={isStained}
                    onChange={() => setIsStained(!isStained)}
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </div>
             </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 h-[400px]">
             {/* Visualization Panel */}
             <div className="relative bg-slate-100 border-r border-slate-200 flex items-center justify-center">
                 <div className="absolute top-3 left-3 bg-white/80 backdrop-blur px-2 py-1 rounded text-xs font-bold text-slate-500 shadow-sm z-10">
                    {isStained ? '染色状态 (Stained)' : '自然状态 (Unstained)'}
                 </div>
                 
                 {/* Circle Mask */}
                 <div className="w-72 h-72 rounded-full bg-white border-4 border-slate-300 relative shadow-inner overflow-hidden">
                    {/* Grid Lines */}
                    <div className="absolute inset-0" style={{ 
                        backgroundImage: 'linear-gradient(rgba(19, 91, 236, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(19, 91, 236, 0.1) 1px, transparent 1px)',
                        backgroundSize: '50px 50px'
                    }}></div>

                    {/* Cells */}
                    {/* Live Cells (Always transparent/white) */}
                    {[
                        {t: '20%', l: '30%'}, {t: '40%', l: '60%'}, {t: '60%', l: '20%'}, {t: '70%', l: '50%'}, {t: '30%', l: '80%'}
                    ].map((pos, i) => (
                        <div key={`live-${i}`} className="absolute w-6 h-6 rounded-full border border-slate-300 bg-white/80 shadow-[0_0_5px_rgba(0,0,0,0.1)] backdrop-blur-sm" style={{ top: pos.t, left: pos.l }}></div>
                    ))}

                    {/* Dead Cells (Blue if stained, White if not) */}
                    {[
                        {t: '25%', l: '50%'}, {t: '55%', l: '75%'}, {t: '80%', l: '35%'}
                    ].map((pos, i) => (
                        <div 
                           key={`dead-${i}`} 
                           className={`absolute w-6 h-6 rounded-full border transition-colors duration-500
                             ${isStained 
                               ? 'bg-blue-800 border-blue-900 opacity-90' // Dead Stained
                               : 'bg-white/80 border-slate-300 shadow-[0_0_5px_rgba(0,0,0,0.1)]' // Dead Unstained (looks live)
                             }`}
                           style={{ top: pos.t, left: pos.l }}
                        ></div>
                    ))}
                 </div>
             </div>

             {/* Principle Panel */}
             <div className="p-8 bg-slate-50 flex flex-col justify-center">
                 <div className="mb-6">
                    <h3 className="font-bold text-slate-900 mb-2">实验原理 (Principle)</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                        台盼蓝（Trypan Blue）无法通过完整的活细胞膜，但可以进入死细胞将其染成蓝色。
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                        通过染色区分死活细胞，确保计数结果代表具有代谢能力的有效种群。
                    </p>
                 </div>
                 
                 <div className={`p-4 rounded-lg border ${!isStained ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200'}`}>
                    <div className="flex gap-3">
                       <AlertOctagon className={!isStained ? 'text-amber-500' : 'text-green-500'} size={24} />
                       <div>
                          <h4 className={`font-bold text-sm ${!isStained ? 'text-amber-800' : 'text-green-800'}`}>
                             {!isStained ? '误差警告' : '状态正常'}
                          </h4>
                          <p className={`text-xs mt-1 ${!isStained ? 'text-amber-700' : 'text-green-700'}`}>
                             {!isStained 
                                ? '未染色会导致死细胞被误计为活细胞，造成种群密度高估。' 
                                : '死细胞已被标记，计数时应排除蓝色细胞。'}
                          </p>
                       </div>
                    </div>
                 </div>
             </div>
          </div>
        </div>
      </div>

      {/* Right: Data & Analytics */}
      <div className="lg:col-span-4 space-y-6">
         {/* Stats Card */}
         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                <TrendingUp size={20} className="text-primary-600" />
                实时数据
            </h3>
            
            <div className="mb-6">
                <div className="flex justify-between text-sm text-slate-500 mb-1">视野内总细胞数</div>
                <div className="text-4xl font-light text-slate-900">8</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div className={`p-3 rounded-lg border ${!isStained ? 'bg-slate-50 border-slate-200' : 'bg-primary-50 border-primary-100'}`}>
                    <div className="text-xs font-bold uppercase text-primary-600 mb-2">Live Count</div>
                    <div className="text-2xl font-bold text-slate-800">{isStained ? 5 : 8}</div>
                    <div className="text-[10px] text-slate-400">Recorded Viable</div>
                </div>
                <div className={`p-3 rounded-lg border ${!isStained ? 'bg-slate-50 border-slate-200 opacity-50' : 'bg-slate-100 border-slate-200'}`}>
                    <div className="text-xs font-bold uppercase text-slate-600 mb-2">Dead Count</div>
                    <div className="text-2xl font-bold text-slate-800">{isStained ? 3 : 0}</div>
                    <div className="text-[10px] text-slate-400">Non-viable</div>
                </div>
            </div>
         </div>

         {/* Chart */}
         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-64 flex flex-col">
            <h3 className="font-bold text-slate-800 mb-4 text-xs uppercase tracking-wider">Impact Analysis</h3>
            <div className="flex-grow">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{fontSize: '12px', borderRadius: '8px'}} />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={40}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.type === 'Error' ? '#cbd5e1' : '#2563eb'} />
                      ))}
                    </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
            <div className="pt-4 mt-2 border-t border-slate-100 text-xs text-amber-600 font-medium text-center">
                {!isStained && "Current Error Margin: +60% Overestimation"}
                {isStained && <span className="text-green-600">Data Corrected</span>}
            </div>
         </div>
      </div>
    </div>
  );
};

export default StainingModule;