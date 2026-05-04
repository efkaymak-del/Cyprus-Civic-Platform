import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Users, Target, MoveRight } from 'lucide-react';

export const PerspectivesPage: React.FC = () => {
  const { t } = useLanguage();

  // Mock aggregated data
  const territoryData = [
    { name: '28.5% (Annan)', count: 450, fill: '#B87333' },
    { name: '29.2% (Crans)', count: 320, fill: '#D29B6C' },
    { name: '30%+ (Modified)', count: 180, fill: '#EBC3A5' },
    { name: 'Status Quo', count: 150, fill: '#A8A29E' },
  ];

  const modelData = [
    { name: 'Federation', value: 55, fill: '#B87333' },
    { name: 'Confederation', value: 25, fill: '#D29B6C' },
    { name: 'Two-State', value: 15, fill: '#EBC3A5' },
    { name: 'Other', value: 5, fill: '#E7E5E4' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-16">
        <div className="flex items-center gap-2 mb-4">
          <Users className="text-stone-400 w-5 h-5" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-copper">Aggregated Community Data</span>
        </div>
        <h1 className="text-4xl font-serif italic text-stone-900 mb-4">{t('common.perspectives')}</h1>
        <p className="text-stone-500 max-w-2xl leading-relaxed">
          Explore how other citizens across both communities are navigating the trade-offs of the Cyprus peace process.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Territory Distribution */}
        <section className="bg-white border border-black/5 p-8 rounded-sm shadow-sm">
          <h3 className="text-lg font-serif font-medium text-stone-900 mb-8">Preferred Territorial Administration (North %)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={territoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#78716c' }} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#fafaf9' }}
                  contentStyle={{ borderRadius: '0', border: '1px solid #e7e5e4', fontSize: '12px' }}
                />
                <Bar dataKey="count" radius={[2, 2, 0, 0]}>
                  {territoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-8 text-xs text-stone-400 italic">
            Sample size: 1,124 configured packages.
          </p>
        </section>

        {/* Governance Model Choices */}
        <section className="bg-white border border-black/5 p-8 rounded-sm shadow-sm">
          <h3 className="text-lg font-serif font-medium text-stone-900 mb-8">Governance Model Preferences</h3>
          <div className="h-[300px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={modelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {modelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col space-y-2 ml-4">
               {modelData.map(m => (
                 <div key={m.name} className="flex items-center gap-2 text-[10px] uppercase tracking-wider font-bold">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: m.fill }}></div>
                    <span className="text-stone-500">{m.name} ({m.value}%)</span>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Convergence Highlight */}
        <section className="lg:col-span-2 bg-white border border-copper p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
           <div className="absolute inset-0 bg-copper/[0.03] pointer-events-none"></div>
           <div className="w-16 h-16 bg-copper rounded-full flex items-center justify-center flex-shrink-0 text-white shadow-lg relative z-10">
             <Target />
           </div>
           <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold text-copper uppercase tracking-widest bg-copper/10 px-2 py-0.5 rounded-sm">Area of Convergence</span>
              </div>
              <h4 className="text-xl font-serif font-medium text-stone-900 mb-2">Property Compensation Fund</h4>
              <p className="text-sm text-stone-600 leading-relaxed max-w-3xl">
                Across both communities, over 72% of simulated packages included an international contribution to the property compensation fund of at least 15 billion euros. This indicates shared recognition of the economic necessity of international support for any property settlement.
              </p>
           </div>
        </section>
      </div>

      {/* Community Comparison Note */}
      <div className="mt-16 pt-12 border-t border-stone-200 text-center">
        <p className="text-stone-500 text-sm max-w-xl mx-auto italic">
          "The purpose of these visualizations is not to identify a winner, but to illuminate the shared patterns and distinct priorities of both communities."
        </p>
      </div>
    </div>
  );
};
