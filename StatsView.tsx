
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { BarChart3, TrendingUp, Users, Eye, Zap, Clock, Calendar } from 'lucide-react';

const StatsView: React.FC = () => {
  const data = [
    { name: 'Seg', eng: 4000 },
    { name: 'Ter', eng: 3000 },
    { name: 'Qua', eng: 9000 },
    { name: 'Qui', eng: 5000 },
    { name: 'Sex', eng: 8000 },
    { name: 'Sáb', eng: 7000 },
    { name: 'Dom', eng: 12000 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black">Seu Desempenho</h2>
          <p className="text-slate-500">Relatórios de engajamento e crescimento.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 border border-slate-800 rounded-full text-xs font-bold uppercase tracking-widest"><Calendar className="w-4 h-4" /> Últimos 7 dias</button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Alcance Total', value: '45.2k', change: '+12%', icon: Eye, color: 'text-indigo-400' },
          { label: 'Engajamento', value: '8.4%', change: '+2.1%', icon: Zap, color: 'text-yellow-400' },
          { label: 'Tempo de Escuta', value: '142h', change: '+8%', icon: Clock, color: 'text-emerald-400' },
        ].map((kpi, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl bg-slate-800 ${kpi.color}`}><kpi.icon className="w-6 h-6" /></div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">{kpi.change}</span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{kpi.label}</p>
            <p className="text-3xl font-black">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 p-8 rounded-[3rem] shadow-xl">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-indigo-400" /> Atividade Semanal</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorEng" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} fontSize={10} />
              <YAxis hide />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }} />
              <Area type="monotone" dataKey="eng" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorEng)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StatsView;
