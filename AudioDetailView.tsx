
import React, { useState, useEffect } from 'react';
import { 
  Play, Pause, Heart, MessageCircle, Share2, Bookmark, 
  ArrowLeft, Headphones, MoreVertical, SkipBack, SkipForward,
  FastForward, Volume2, Mic2
} from 'lucide-react';
import { Post } from '../types';

interface AudioDetailViewProps {
  post: Post;
  onBack: () => void;
  onProfileClick: (userId: string) => void;
}

const AudioDetailView: React.FC<AudioDetailViewProps> = ({ post, onBack, onProfileClick }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasCountedPlay, setHasCountedPlay] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    // Fix: Use any instead of NodeJS.Timeout for browser environment compatibility
    let timer: any;
    if (isPlaying && !hasCountedPlay) {
      timer = setTimeout(() => {
        setHasCountedPlay(true);
      }, 5000);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, hasCountedPlay]);

  return (
    <div className="fixed inset-0 z-[120] bg-black text-white flex flex-col animate-in fade-in slide-in-from-bottom-10 duration-500 overflow-y-auto custom-scrollbar">
      {/* Background Cover */}
      <img src={post.mediaUrl} className="absolute inset-0 w-full h-full object-cover opacity-20 blur-2xl" alt="" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90" />

      {/* Header */}
      <div className="relative z-10 px-8 py-6 flex items-center justify-between">
        <button onClick={onBack} className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-yellow-400">Tocando Agora</span>
          <span className="text-xs font-bold opacity-60">Eyes Open Audio Engine</span>
        </div>
        <button className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all">
          <MoreVertical className="w-6 h-6" />
        </button>
      </div>

      <div className="relative z-10 flex-1 flex flex-col md:flex-row gap-12 px-8 max-w-7xl mx-auto w-full pt-10 pb-20">
        {/* Left Section: Cover & Player */}
        <div className="flex-1 space-y-10 flex flex-col items-center md:items-start">
          <div className="relative w-full aspect-square max-w-[500px] rounded-[3.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] group">
             <img src={post.mediaUrl} className="w-full h-full object-cover transition-transform duration-[10s] ease-linear group-hover:scale-110" alt="" />
             <div className="absolute inset-0 bg-black/20" />
          </div>

          <div className="w-full space-y-8">
            <div className="text-center md:text-left">
              <h2 className="text-5xl font-black tracking-tighter mb-4">{post.audioMetadata?.title || 'Sem Título'}</h2>
              <div 
                onClick={() => onProfileClick(post.authorId)}
                className="inline-flex items-center gap-3 cursor-pointer group"
              >
                <img src={post.author.avatar} className="w-10 h-10 rounded-full border-2 border-yellow-400" alt="" />
                <span className="text-lg font-bold text-slate-300 group-hover:text-white transition-colors">@{post.author.username}</span>
              </div>
            </div>

            {/* Waveform & Progress */}
            <div className="space-y-4">
              <div className="flex items-end gap-1 h-20 w-full px-4">
                {Array.from({ length: 60 }).map((_, i) => (
                  <div key={i} className={`flex-1 bg-yellow-400/30 rounded-full transition-all duration-300 ${isPlaying ? 'animate-pulse' : 'h-2'}`}
                    style={{ height: isPlaying ? `${Math.random() * 80 + 20}%` : '8px' }} />
                ))}
              </div>
              <div className="flex justify-between text-[11px] font-black text-slate-500 uppercase tracking-widest">
                <span>01:42</span>
                <span>03:42</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center md:justify-start gap-10">
               <button className="text-slate-400 hover:text-white transition-colors"><SkipBack className="w-8 h-8" /></button>
               <button 
                 onClick={() => setIsPlaying(!isPlaying)}
                 className="w-24 h-24 bg-yellow-400 text-slate-950 rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all"
               >
                 {isPlaying ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current translate-x-1" />}
               </button>
               <button className="text-slate-400 hover:text-white transition-colors"><SkipForward className="w-8 h-8" /></button>
            </div>
          </div>
        </div>

        {/* Right Section: Info & Comments */}
        <div className="w-full md:w-[450px] space-y-10">
          <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10 p-8 space-y-6">
             <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex items-center gap-3">
                   <Headphones className="w-5 h-5 text-yellow-400" />
                   <span className="font-black text-sm uppercase tracking-widest">{post.playsCount.toLocaleString()} Audições</span>
                </div>
                <div className="flex gap-4">
                   <button onClick={() => setLiked(!liked)} className={`${liked ? 'text-rose-500' : 'text-slate-400'} transition-colors`}><Heart className={`w-6 h-6 ${liked ? 'fill-current' : ''}`} /></button>
                   <button className="text-slate-400 hover:text-white"><Share2 className="w-6 h-6" /></button>
                   <button className="text-slate-400 hover:text-white"><Bookmark className="w-6 h-6" /></button>
                </div>
             </div>
             
             <div className="space-y-4">
                <h4 className="font-black text-slate-400 uppercase text-xs tracking-widest">Sobre este áudio</h4>
                <p className="text-slate-200 leading-relaxed font-medium opacity-80">{post.audioMetadata?.description || 'Nenhuma descrição detalhada fornecida pelo autor.'}</p>
             </div>
          </div>

          <div className="space-y-6">
             <h4 className="font-black text-white text-xl flex items-center gap-3 px-2">
                <MessageCircle className="w-6 h-6 text-indigo-400" /> Comentários
             </h4>
             <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex gap-4 bg-white/5 p-4 rounded-3xl border border-white/5">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} className="w-10 h-10 rounded-full bg-slate-800" alt="" />
                     <div className="flex-1">
                        <p className="text-xs font-black mb-1">Usuário MZ {i}</p>
                        <p className="text-sm text-slate-400 font-medium">Uau, a qualidade deste áudio está incrível! {i === 2 ? '🎙️' : '🔥'}</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioDetailView;
