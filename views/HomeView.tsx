import React from 'react';
import { ArrowRight, PlayCircle, Activity, Search, Globe, Users, Beaker, Pipette, Grid, Monitor } from 'lucide-react';
import { ToolItem } from '../types';

interface HomeViewProps {
  onStartExperiment: () => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onStartExperiment }) => {
  
  const tools: ToolItem[] = [
    {
      id: '1',
      name: '安琪酵母 (Angel Yeast)',
      subLabel: '10g / Packet',
      category: 'Material',
      tags: ['SACCHAROMYCES', 'ACTIVE DRY'],
      description: '用于接种的初始菌种。实验前需进行活化处理，确保种群起始密度适宜。',
      imageUrl: 'https://images.unsplash.com/photo-1626302482705-0959828d8442?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: '2',
      name: '马铃薯葡萄糖培养基 (PDA)',
      subLabel: 'Liquid Medium',
      category: 'Material',
      tags: ['STERILE', 'NUTRIENT RICH'],
      description: '为酵母菌提供碳源、氮源及无机盐。需经高压蒸汽灭菌后使用。',
      imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: '3',
      name: '血球计数板 (Hemocytometer)',
      subLabel: 'Standard Grid',
      category: 'Instrument',
      tags: ['PRECISION', 'GLASS'],
      description: '用于在显微镜下对酵母菌细胞进行精确计数。包含特定的计数室网格。',
      imageUrl: 'https://images.unsplash.com/photo-1579165466741-7f35a4755657?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: '4',
      name: '微量移液器 (Micropipette)',
      subLabel: '10-100μL',
      category: 'Instrument',
      tags: ['CALIBRATED', 'ADJUSTABLE'],
      description: '用于精准吸取少量菌液进行稀释或滴加至计数板。需配合枪头使用。',
      imageUrl: 'https://images.unsplash.com/photo-1581093588401-fbb0777894a7?q=80&w=600&auto=format&fit=crop'
    }
  ];

  return (
    <div className="pb-20">
      {/* Hero Header */}
      <header className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2000&auto=format&fit=crop" 
            alt="Lab Background" 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-primary-900/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/20 border border-primary-500/30 text-primary-200 text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
              高中生物必修实验 · 必修3
            </div>
            <h1 className="text-4xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
              探究培养液中酵母<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-200">
                种群数量的动态变化
              </span>
            </h1>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-2xl">
              本实验通过显微镜直接计数法，探究酵母菌种群数量随时间的变化规律。掌握血细胞计数板的使用方法，理解数学模型在种群数量变化研究中的应用。
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onStartExperiment}
                className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-3.5 rounded-lg font-medium transition-all shadow-lg shadow-primary-600/30 flex items-center gap-2 group"
              >
                开始实验
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3.5 rounded-lg font-medium transition-all backdrop-blur-sm flex items-center gap-2">
                <PlayCircle size={18} />
                观看演示视频
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Goals (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
              <div className="bg-slate-50 p-5 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Activity size={20} className="text-primary-600" />
                  实验目标
                </h2>
                <span className="text-xs font-medium text-slate-500 bg-slate-200 px-2 py-1 rounded">核心素养</span>
              </div>
              <div className="p-6 space-y-6">
                 {[
                   { title: '生命观念', desc: '理解种群数量变化的“J”形和“S”形曲线模型及其形成原因。', icon: <Activity /> },
                   { title: '科学探究', desc: '掌握抽样检测的方法，学会使用血细胞计数板进行计数。', icon: <Search /> },
                   { title: '科学思维', desc: '通过实验数据构建数学模型，分析环境因素对种群的影响。', icon: <Globe /> },
                   { title: '社会责任', desc: '关注微生物发酵技术在生产生活中的应用，培养环保意识。', icon: <Users /> },
                 ].map((goal, idx) => (
                   <div key={idx} className="flex gap-4 group">
                     <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                       {React.cloneElement(goal.icon as React.ReactElement, { size: 20 })}
                     </div>
                     <div>
                       <h3 className="font-semibold text-slate-900 text-sm mb-1">{goal.title}</h3>
                       <p className="text-xs text-slate-500 leading-relaxed">{goal.desc}</p>
                     </div>
                   </div>
                 ))}
              </div>
            </div>
          </div>

          {/* Right Column: Tools (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
              <div className="bg-slate-50 p-5 border-b border-slate-100 flex items-center justify-between">
                 <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Beaker size={20} className="text-primary-600" />
                  实验工具与材料
                </h2>
                <span className="text-xs text-slate-500">共 {tools.length} 项关键物品</span>
              </div>
              
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {tools.map((tool) => (
                  <div key={tool.id} className="group bg-slate-50 rounded-xl overflow-hidden border border-slate-200 hover:border-primary-300 hover:shadow-md transition-all duration-300">
                    <div className="aspect-video overflow-hidden bg-white relative">
                      <img 
                        src={tool.imageUrl} 
                        alt={tool.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-[10px] font-bold px-2 py-1 rounded text-primary-700 border border-primary-100 uppercase">
                        {tool.category === 'Material' ? '实验材料' : '核心仪器'}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-sm font-bold text-slate-900 line-clamp-1" title={tool.name}>{tool.name}</h3>
                        {tool.subLabel && (
                          <span className="text-[10px] font-mono text-slate-500 bg-white border border-slate-200 px-1.5 py-0.5 rounded ml-2 whitespace-nowrap">
                            {tool.subLabel}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mb-3 h-8 line-clamp-2">
                        {tool.description}
                      </p>
                      <div className="flex gap-2">
                        {tool.tags.map(tag => (
                          <span key={tag} className="text-[10px] uppercase font-semibold text-slate-400 border border-slate-200 px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Error Analysis Module Teaser */}
             <div className="bg-gradient-to-r from-white to-slate-50 rounded-xl shadow-lg border border-slate-100 p-8 mt-8">
                <div className="flex items-center gap-4 mb-6">
                   <div className="h-px bg-slate-200 flex-grow"></div>
                   <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                     <Activity size={24} className="text-primary-600" />
                     实验误差分析模块
                   </h2>
                   <div className="h-px bg-slate-200 flex-grow"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { title: '取样操作误差', desc: '模拟未摇匀取样对结果的影响', icon: <Pipette size={32} /> },
                    { title: '计数工具误差', desc: '先滴液后盖片导致的计数偏差', icon: <Grid size={32} /> },
                    { title: '样本处理误差', desc: '染色时间不足与死活细胞判别', icon: <Monitor size={32} /> }
                  ].map((mod, idx) => (
                    <div 
                      key={idx} 
                      onClick={onStartExperiment}
                      className="group cursor-pointer relative bg-white rounded-xl p-6 border border-slate-200 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300 hover:-translate-y-1"
                    >
                       <div className="absolute top-0 left-0 w-full h-1 bg-primary-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-xl"></div>
                       <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-4 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                         {mod.icon}
                       </div>
                       <h3 className="font-bold text-slate-900 mb-2">{mod.title}</h3>
                       <p className="text-xs text-slate-500 mb-4">{mod.desc}</p>
                       <div className="flex items-center text-primary-600 font-medium text-xs group-hover:translate-x-1 transition-transform">
                          进入模块 <ArrowRight size={14} className="ml-1" />
                       </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeView;