
import React, { useState } from 'react';
import { Search, Filter, Sparkles, TrendingUp, Music, Image as ImageIcon, Video, Mic } from 'lucide-react';

const ExploreView: React.FC = () => {
  const [activeTab, setActiveTab] = useState('trending');

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="relative group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-500 group-focus-within:text-yellow-400 transition-colors" />
        <input 
          type="text" 
          placeholder="Pesquisar hashtags, tópicos ou sentimentos..." 
          className="w-full bg-slate-900/50 border border-slate-800 rounded-[2.5rem] py-5 pl-16 pr-8 text-lg focus:ring-4 focus:ring-yellow-400/10 outline-none transition-all"
        />
        <button className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
        {[
          { id: 'trending', label: 'Tendências', icon: TrendingUp },
          { id: 'audio', label: 'Vox & Podcasts', icon: Mic },
          { id: 'visual', label: 'Fotos & Vídeos', icon: ImageIcon },
          { id: 'sentiment', label: 'Por Vibe', icon: Sparkles }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-yellow-400 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-500'}`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="aspect-square bg-slate-900 rounded-[2rem] border border-slate-800 overflow-hidden relative group cursor-pointer">
            <img src={`https://picsum.photos/seed/explore${i}/500`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end">
              <p className="text-xs font-bold text-yellow-400 uppercase tracking-widest mb-1">#Tecnologia</p>
              <h4 className="font-bold text-sm line-clamp-2">O futuro da IA em Moçambique</h4>
              <div className="flex items-center gap-3 mt-3 text-[10px] text-slate-400">
                <span className="flex items-center gap-1"><Mic className="w-3 h-3" /> 12k ouvintes</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreView;
