
import React, { useState, useEffect, useMemo } from 'react';
import AudioPostCard from '../components/AudioPostCard';
import { Sparkles, Mic, Image as ImageIcon, Video } from 'lucide-react';
import { Post } from '../types';

interface HomeViewProps {
  onProfileClick: (userId: string) => void;
  onPostDetailClick: (post: Post) => void;
  onAudioDetailClick: (post: Post) => void;
  onShareClick: (post: Post) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ 
  onProfileClick, onPostDetailClick, onAudioDetailClick, onShareClick 
}) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [localPosts, setLocalPosts] = useState<Post[]>([]);

  useEffect(() => {
    // Zero Absoluto: Carrega apenas posts criados localmente
    const saved = JSON.parse(localStorage.getItem('user_posts') || '[]');
    setLocalPosts(saved);
  }, []);

  const allPosts = useMemo(() => {
    if (activeFilter === 'all') return localPosts;
    return localPosts.filter(p => p.type === activeFilter || (activeFilter === 'audio' && p.type === 'recording'));
  }, [localPosts, activeFilter]);

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-2 gap-4">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tighter">Feed Real</h2>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Vozes Reais de Moçambique</p>
        </div>
        <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800 shadow-inner w-full sm:w-auto overflow-x-auto no-scrollbar">
           {['all', 'audio', 'image', 'text'].map(f => (
             <button 
              key={f} 
              onClick={() => setActiveFilter(f)} 
              className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeFilter === f ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
             >
               {f === 'all' ? 'Tudo' : f === 'audio' ? 'Voz' : f === 'image' ? 'Visual' : 'Texto'}
             </button>
           ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-8 animate-in fade-in duration-700">
        {allPosts.length > 0 ? (
          allPosts.map(post => (
            <AudioPostCard 
              key={post.id} 
              post={post} 
              onProfileClick={onProfileClick} 
              onPostDetailClick={onPostDetailClick} 
              onAudioDetailClick={onAudioDetailClick}
              onShareClick={onShareClick}
            />
          ))
        ) : (
          <div className="text-center py-40 bg-slate-900/10 rounded-[4rem] border border-dashed border-slate-800">
             <Sparkles className="w-12 h-12 text-slate-800 mx-auto mb-4" />
             <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">A rede está nascendo... Seja o primeiro!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeView;
