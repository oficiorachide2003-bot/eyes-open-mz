
import React, { useState } from 'react';
import { Play, Pause, MessageCircle, Heart, Repeat2, Share2, MoreHorizontal, Headphones, Mic2, UserCheck, AlertTriangle, Maximize2 } from 'lucide-react';
import { Post } from '../types';

interface AudioPostCardProps {
  post: Post;
  onProfileClick?: (userId: string) => void;
  onPostDetailClick?: (post: Post) => void;
  onAudioDetailClick?: (post: Post) => void;
  onShareClick?: (post: Post) => void;
}

const AudioPostCard: React.FC<AudioPostCardProps> = ({ 
  post, onProfileClick, onPostDetailClick, onAudioDetailClick, onShareClick 
}) => {
  const [liked, setLiked] = useState(false);

  const handleBodyClick = (e: React.MouseEvent) => {
    if (post.type === 'recording' || post.type === 'audio') onAudioDetailClick?.(post);
    else onPostDetailClick?.(post);
  };

  const isRepost = post.type === 'repost' && post.originalAuthor;
  const authorToUse = isRepost ? post.originalAuthor! : post.author;

  return (
    <div 
      className="group/card relative bg-black border border-slate-800 rounded-[3.5rem] overflow-hidden transition-all hover:border-dynamic-accent/50 shadow-2xl h-[550px] animate-fade-in"
    >
      {/* IMAGEM/MÍDIA FUNDO (Ocupa o card inteiro com object-contain) */}
      <div 
        className="absolute inset-0 z-0 flex items-center justify-center cursor-pointer bg-slate-950"
        onClick={handleBodyClick}
      >
        {post.type === 'image' && post.mediaUrl ? (
          <img 
            src={post.mediaUrl} 
            className="w-full h-full object-contain transition-transform duration-[2s] group-hover/card:scale-105" 
            style={post.visualMetadata ? { 
              filter: `brightness(${post.visualMetadata.brightness}) contrast(${post.visualMetadata.contrast}) saturate(${post.visualMetadata.saturation})`, 
              transform: `rotate(${post.visualMetadata.rotation}deg)` 
            } : {}}
            alt="Voz Visual"
          />
        ) : (
          <div className="w-full h-full bg-slate-900 flex flex-col justify-center p-12 text-center"
               style={post.type === 'text' ? { 
                 backgroundColor: post.textMetadata?.backgroundColor || '#0f172a',
                 color: post.textMetadata?.color || '#ffffff',
                 fontFamily: post.textMetadata?.fontFamily || 'Inter'
               } : {}}>
            {post.type === 'text' ? (
               <p className="font-black text-3xl leading-tight tracking-tighter line-clamp-6">
                 {post.content}
               </p>
            ) : (
               <div className="flex flex-col items-center gap-4 opacity-40">
                  <Play className="w-20 h-20 fill-current text-dynamic-accent" />
                  <p className="font-black uppercase tracking-widest text-[10px]">Mídia em Processamento</p>
               </div>
            )}
          </div>
        )}
      </div>

      {/* OVERLAY GRADIENTE TOPO */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/90 via-black/40 to-transparent z-10 pointer-events-none" />

      {/* CABEÇALHO DO AUTOR (SOBREPOSTO) */}
      <div className="absolute top-0 inset-x-0 p-8 flex items-center justify-between z-20">
        <div 
          className="flex items-center gap-4 cursor-pointer group/author bg-black/20 backdrop-blur-md p-2 pr-6 rounded-full border border-white/10 hover:bg-black/40 transition-all" 
          onClick={(e) => { 
            e.stopPropagation(); 
            onProfileClick?.(authorToUse.id); 
          }}
        >
          <div className="relative">
            <img 
              src={authorToUse.avatar} 
              className="w-12 h-12 rounded-full border-2 border-white/20 group-hover/author:border-dynamic-accent transition-all object-cover" 
              alt={authorToUse.displayName}
            />
            {authorToUse.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-0.5 border-2 border-black">
                <UserCheck className="w-2.5 h-2.5 text-white fill-current" />
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-black text-white text-sm leading-none mb-1 group-hover/author:text-dynamic-accent transition-colors tracking-tight">
              {authorToUse.displayName}
            </span>
            <span className="text-[9px] uppercase font-black tracking-[0.2em] text-white/60">
              @{authorToUse.username}
            </span>
          </div>
        </div>
        
        <div className="flex gap-2">
           <button 
             onClick={(e) => { e.stopPropagation(); handleBodyClick(e); }}
             className="p-3 bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl text-white/50 hover:text-white transition-all shadow-dynamic-glow"
           >
             <Maximize2 className="w-5 h-5" />
           </button>
           <button 
             onClick={(e) => e.stopPropagation()} 
             className="p-3 bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl text-white/50 hover:text-white transition-all"
           >
             <MoreHorizontal className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* OVERLAY GRADIENTE BASE */}
      <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-black via-black/60 to-transparent z-10 pointer-events-none" />

      {/* CONTEÚDO E INTERAÇÃO (SOBREPOSTO NA BASE) */}
      <div className="absolute bottom-0 inset-x-0 p-8 space-y-6 z-20">
        
        {/* LEGENDA ESCRITA - Obrigatória e visível */}
        {post.caption && (
          <div className="max-w-md animate-in slide-in-from-left duration-700">
             <div className="bg-white/5 backdrop-blur-xl border-l-4 border-dynamic-accent p-4 rounded-r-2xl">
                <p className="text-white text-sm font-bold leading-relaxed line-clamp-3 italic drop-shadow-md">
                  "{post.caption}"
                </p>
             </div>
          </div>
        )}

        {/* REPOST INFO */}
        {isRepost && (
           <div className="flex items-center gap-2 text-dynamic-accent font-black text-[10px] uppercase tracking-[0.3em] bg-white/5 w-fit px-4 py-1.5 rounded-full border border-dynamic-accent/20">
              <Repeat2 className="w-3 h-3" /> Eco de @{post.author.username}
           </div>
        )}

        {/* BARRA DE AÇÕES GLASSMORFISMO DINÂMICO */}
        <div className="flex items-center justify-between glass-panel p-4 rounded-[2.5rem] shadow-2xl">
          <div className="flex items-center gap-2 md:gap-6">
            <button 
              onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
              className={`flex items-center gap-3 px-5 py-3 rounded-2xl transition-all group/btn ${liked ? 'bg-rose-500/20 text-rose-500' : 'hover:bg-white/10 text-white/70'}`}
            >
              <Heart className={`w-6 h-6 ${liked ? 'fill-current' : ''}`} />
              <span className="font-black text-xs">{post.likes + (liked ? 1 : 0)}</span>
            </button>

            <button 
              onClick={(e) => { e.stopPropagation(); onPostDetailClick?.(post); }}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl text-white/70 hover:bg-white/10 hover:text-dynamic-accent transition-all group/btn"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="font-black text-xs">{post.commentsCount}</span>
            </button>

            <button 
              onClick={(e) => { e.stopPropagation(); onShareClick?.(post); }}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl text-white/70 hover:bg-white/10 hover:text-emerald-500 transition-all group/btn"
            >
              <Repeat2 className="w-6 h-6" />
              <span className="font-black text-xs">{post.reposts}</span>
            </button>
          </div>
          
          <div className="hidden sm:flex items-center gap-3 px-5 py-3 bg-white/5 rounded-2xl border border-white/10">
            <div className="flex flex-col items-end">
              <span className="text-[8px] font-black text-dynamic-accent uppercase tracking-widest leading-none mb-1">Impacto MZ</span>
              <span className="text-xs font-black text-white leading-none">{(post.playsCount / 1000).toFixed(1)}k</span>
            </div>
            <Headphones className="w-5 h-5 text-dynamic-accent" />
          </div>
        </div>
      </div>

      {/* INDICADOR DE TEMPO FLUTUANTE */}
      <div className="absolute top-10 right-32 z-20">
        <div className="bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
          <span className="text-[10px] font-black text-white/70 uppercase tracking-widest">{post.timestamp}</span>
        </div>
      </div>
    </div>
  );
};

export default AudioPostCard;
