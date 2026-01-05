
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell, PieChart, Pie } from 'recharts';
import { Shield, Users, AlertTriangle, CheckCircle, TrendingUp, Mic2, Heart, MessageSquare, Zap, Eye, Share2 } from 'lucide-react';

const AdminView: React.FC = () => {
  const engagementByType = [
    { type: 'Áudio (Vox)', rate: 85, color: '#6366f1' },
    { type: 'Imagem + Áudio', rate: 92, color: '#a855f7' },
    { type: 'Vídeo', rate: 78, color: '#ec4899' },
    { type: 'Texto', rate: 45, color: '#94a3b8' },
  ];

  const dailyGrowth = [
    { name: '01/03', active: 4000, new: 2400 },
    { name: '02/03', active: 4500, new: 2800 },
    { name: '03/03', active: 5100, new: 3200 },
    { name: '04/03', active: 4800, new: 2100 },
    { name: '05/03', active: 6000, new: 4500 },
    { name: '06/03', active: 7500, new: 5200 },
    { name: '07/03', active: 9000, new: 6800 },
  ];

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/50 p-6 rounded-[2.5rem] border border-slate-800">
        <div>
          <h2 className="text-3xl font-black text-white">Console Admin</h2>
          <p className="text-slate-500">Monitoramento global e moderação algorítmica.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => <img key={i} src={`https://picsum.photos/seed/mod${i}/100`} className="w-8 h-8 rounded-full border-2 border-slate-900" />)}
           </div>
           <span className="text-xs font-bold text-slate-400">4 Moderadores Online</span>
        </div>
      </div>

      {/* KPI Real-time Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Ouvintes em Tempo Real', value: '14.2k', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-400/10' },
          { label: 'Engajamento por Voz', value: '88%', icon: Mic2, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
          { label: 'Tempo Médio/Vox', value: '2.4m', icon: Eye, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
          { label: 'Denúncias Ativas', value: '12', icon: AlertTriangle, color: 'text-rose-400', bg: 'bg-rose-400/10' },
        ].map((kpi, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl hover:border-slate-700 transition-colors group">
             <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl ${kpi.bg} group-hover:scale-110 transition-transform`}>
                   <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
                </div>
                <div className="text-right">
                   <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest leading-none mb-1">Status</p>
                   <span className="text-xs font-bold text-emerald-400 flex items-center justify-end gap-1">
                      <TrendingUp className="w-3 h-3" />
                      +5.2%
                   </span>
                </div>
             </div>
             <p className="text-slate-400 text-sm font-medium">{kpi.label}</p>
             <p className="text-3xl font-black text-white">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] shadow-xl">
           <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg flex items-center gap-3">
                 <TrendingUp className="w-5 h-5 text-indigo-400" />
                 Crescimento Diário
              </h3>
              <select className="bg-slate-800 border-none rounded-lg text-xs py-1 px-3">
                 <option>Últimos 7 dias</option>
                 <option>Últimos 30 dias</option>
              </select>
           </div>
           <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={dailyGrowth}>
                    <defs>
                       <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                      itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="active" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] shadow-xl">
           <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg flex items-center gap-3">
                 <Heart className="w-5 h-5 text-rose-500" />
                 Engajamento por Formato
              </h3>
              <Zap className="w-4 h-4 text-slate-700" />
           </div>
           <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={engagementByType} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="type" type="category" stroke="#94a3b8" fontSize={12} width={100} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: '#1e293b' }} contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '8px' }} />
                    <Bar dataKey="rate" radius={[0, 8, 8, 0]} barSize={32}>
                       {engagementByType.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} />
                       ))}
                    </Bar>
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* Moderation Engine Monitoring */}
      <div className="bg-slate-900 border border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-slate-800 bg-slate-950/30 flex items-center justify-between">
           <div>
              <h3 className="font-bold text-xl text-white">Análise de Risco em Tempo Real (IA)</h3>
              <p className="text-slate-500 text-sm">Escaneando texto, áudio e imagem simultaneamente.</p>
           </div>
           <button className="px-4 py-2 bg-indigo-600/10 text-indigo-400 text-xs font-bold rounded-xl border border-indigo-600/20 hover:bg-indigo-600/20 transition-all">
              Configurar Filtros
           </button>
        </div>
        <div className="overflow-x-auto">
           <table className="w-full text-left">
              <thead className="bg-slate-800/20 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                 <tr>
                    <th className="px-8 py-4">Conteúdo Analisado</th>
                    <th className="px-8 py-4">Score de Toxicidade</th>
                    <th className="px-8 py-4">Status de Risco</th>
                    <th className="px-8 py-4">Ação IA</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                 {[
                   { id: '1', type: 'Audio', score: '0.92', status: 'CRÍTICO', action: 'Bloqueado', snippet: 'Discurso de ódio detectado no áudio...' },
                   { id: '2', type: 'Texto', score: '0.45', status: 'MÉDIO', action: 'Sinalizado', snippet: 'Spam comercial em massa...' },
                   { id: '3', type: 'Imagem', score: '0.12', status: 'BAIXO', action: 'Aprovado', snippet: 'Conteúdo de alta qualidade verificado...' }
                 ].map((item) => (
                   <tr key={item.id} className="hover:bg-slate-800/30 transition-colors group">
                      <td className="px-8 py-6">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-indigo-600/10 transition-colors">
                               {item.type === 'Audio' ? <Mic2 className="w-4 h-4" /> : item.type === 'Texto' ? <MessageSquare className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </div>
                            <span className="text-sm font-semibold text-slate-200">{item.snippet}</span>
                         </div>
                      </td>
                      <td className="px-8 py-6">
                         <div className="w-full max-w-[100px] bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500" style={{ width: `${parseFloat(item.score)*100}%` }} />
                         </div>
                         <span className="text-[10px] font-mono font-bold text-slate-500 mt-1 block">{item.score}</span>
                      </td>
                      <td className="px-8 py-6">
                         <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest ${item.status === 'CRÍTICO' ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : item.status === 'MÉDIO' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>
                            {item.status}
                         </span>
                      </td>
                      <td className="px-8 py-6">
                         <span className="text-sm font-bold text-slate-400">{item.action}</span>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </div>
    </div>
  );
};

export default AdminView;
