
import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, Pause, Heart, MessageCircle, Share2, ArrowLeft, 
  MoreVertical, Send, CheckCircle2, Calendar, Clock,
  Repeat2, Eye, Mic, Trash2, AlertCircle, Volume2, 
  CornerDownRight, ShieldAlert, X, UserX, Maximize2
} from 'lucide-react';
import { Post, Comment } from '../types';

interface PostDetailViewProps {
  post: Post;
  onBack: () => void;
  onProfileClick: (userId: string) => void;
}

const PostDetailView: React.FC<PostDetailViewProps> = ({ post, onBack, onProfileClick }) => {
  const [liked, setLiked] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [replyTo, setReplyTo] = useState<Comment | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<string | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isCommentsEnabled, setIsCommentsEnabled] = useState(post.allowComments);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  useEffect(() => {
    setComments([
      {
        id: 'c1',
        author: { id: 'u3', username: 'moz_vibes', displayName: 'Vibes Maputo', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vibes', isVerified: true, bio: '', stats: { followers: 0, following: 0, posts: 0, views: 0, plays: 0 }, connectionStatus: 'none', friendStatus: 'none' },
        text: 'Qualidade sonora impecável! Moçambique no topo. 🔥',
        timestamp: '15 min atrás',
        likes: 12,
        replies: [
          {
            id: 'r1',
            author: { id: 'u4', username: 'p_marcos', displayName: 'Paulo Marcos', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Paulo', isVerified: false, bio: '', stats: { followers: 0, following: 0, posts: 0, views: 0, plays: 0 }, connectionStatus: 'none', friendStatus: 'none' },
            text: 'Concordo plenamente!',
            timestamp: '5 min atrás',
            likes: 2
          }
        ]
      }
    ]);
  }, []);

  const handleSendComment = () => {
    if (!commentText.trim() && !recordedAudio) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      author: { id: 'me', username: 'me', displayName: 'Você', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', isVerified: true, bio: '', stats: { followers: 0, following: 0, posts: 0, views: 0, plays: 0 }, connectionStatus: 'none', friendStatus: 'none' },
      text: commentText,
      audioUrl: recordedAudio || undefined,
      timestamp: 'Agora',
      likes: 0
    };

    if (replyTo) {
      setComments(prev => prev.map(c => 
        c.id === replyTo.id ? { ...c, replies: [...(c.replies || []), newComment] } : c
      ));
      setReplyTo(null);
    } else {
      setComments([newComment, ...comments]);
    }
    
    setCommentText('');
    setRecordedAudio(null);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        setRecordedAudio(URL.createObjectURL(blob));
      };
      recorder.start();
      setIsRecording(true);
      setTimeout(() => stopRecording(), 30000); 
    } catch (e) { alert('Acesso ao microfone negado.'); }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const renderComment = (c: Comment, isReply: boolean = false) => (
    <div key={c.id} className={`${isReply ? 'ml-12 mt-3 border-l-2 border-indigo-500/20 pl-4 animate-in slide-in-from-left-2' : 'bg-slate-900/60 border border-white/5 p-6 rounded-[2.5rem] flex gap-4 transition-all hover:border-indigo-500/30'}`}>
      <img 
        src={c.author.avatar} 
        onClick={(e) => { e.stopPropagation(); onProfileClick(c.author.id); }} 
        className={`${isReply ? 'w-8 h-8' : 'w-12 h-12'} rounded-full cursor-pointer border-2 border-slate-800 object-cover shadow-lg hover:scale-105 transition-transform`} 
        alt=""
      />
      <div className="flex-1 space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <span 
              onClick={(e) => { e.stopPropagation(); onProfileClick(c.author.id); }}
              className={`font-bold ${isReply ? 'text-xs' : 'text-sm'} block text-white cursor-pointer hover:text-yellow-400 transition-colors`}
            >
              {c.author.displayName}
            </span>
            <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{c.timestamp}</span>
          </div>
          <div className="flex gap-1">
            <button className="p-2 text-slate-600 hover:text-rose-500 transition-colors"><ShieldAlert className="w-4 h-4" /></button>
            <button className="p-2 text-slate-600 hover:text-white"><MoreVertical className="w-4 h-4" /></button>
          </div>
        </div>

        {c.text && <p className={`text-slate-300 ${isReply ? 'text-xs' : 'text-sm'} leading-relaxed font-medium`}>{c.text}</p>}
        
        {c.audioUrl && (
          <div className="bg-slate-950 p-3 rounded-2xl flex items-center gap-3 border border-slate-800 w-fit min-w-[180px]">
             <button className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg"><Play className="w-3 h-3 text-white fill-current" /></button>
             <div className="flex-1 flex items-end gap-0.5 h-6 px-1">
                {[1,3,2,5,4,2,3,4,1,3].map((h, i) => (
                  <div key={i} className="flex-1 bg-indigo-500/40 rounded-full animate-wave" style={{ height: `${h * 20}%`, animationDelay: `${i * 0.1}s` }} />
                ))}
             </div>
             <span className="text-[9px] font-black text-indigo-400">0:12</span>
          </div>
        )}

        <div className="flex gap-6 pt-1">
          <button className="text-[9px] font-black uppercase text-slate-500 hover:text-rose-500 flex items-center gap-1.5 transition-colors">
            <Heart className="w-3.5 h-3.5" /> {c.likes}
          </button>
          {!isReply && (
            <button 
              onClick={() => setReplyTo(c)}
              className="text-[9px] font-black uppercase text-slate-500 hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
            >
              <CornerDownRight className="w-3.5 h-3.5" /> Responder
            </button>
          )}
        </div>

        {c.replies?.map(r => renderComment(r, true))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[120] bg-slate-950 text-white flex flex-col animate-in fade-in slide-in-from-bottom-6 duration-500 overflow-hidden">
      
      {/* FULL SCREEN OVERLAY - Imersão Absoluta */}
      {isFullScreen && (
        <div className="fixed inset-0 z-[300] bg-black flex items-center justify-center p-0 animate-in zoom-in duration-300">
          <button 
            onClick={() => setIsFullScreen(false)}
            className="absolute top-10 right-10 z-[310] p-4 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-full text-white transition-all active:scale-95 shadow-2xl"
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="w-full h-full flex items-center justify-center bg-black">
            {post.type === 'image' && post.mediaUrl && (
              <img 
                src={post.mediaUrl} 
                className="max-w-full max-h-full object-contain" 
                style={post.visualMetadata ? { filter: `brightness(${post.visualMetadata.brightness}) contrast(${post.visualMetadata.contrast}) saturate(${post.visualMetadata.saturation})` } : {}}
                alt="Fullscreen MZ"
              />
            )}
            {post.type === 'text' && (
              <div 
                className="w-full h-full p-20 flex flex-col justify-center text-center overflow-y-auto" 
                style={{ 
                  backgroundColor: post.textMetadata?.backgroundColor || '#0f172a', 
                  color: post.textMetadata?.color || '#ffffff', 
                  fontFamily: post.textMetadata?.fontFamily || 'Inter',
                  textAlign: post.textMetadata?.alignment || 'center',
                  lineHeight: post.textMetadata?.lineHeight || 1.5
                }}
              >
                {post.caption && <h2 className="font-black text-6xl mb-8 tracking-tighter">{post.caption}</h2>}
                <p className="font-bold text-3xl leading-relaxed">{post.content}</p>
              </div>
            )}
            {(post.type === 'video' || post.type === 'audio') && post.mediaUrl && (
                <img src={post.mediaUrl} className="max-w-full max-h-full object-contain opacity-80" alt="" />
            )}
          </div>
        </div>
      )}

      {/* Detail Header */}
      <header className="bg-slate-950/80 backdrop-blur-xl border-b border-white/5 px-8 py-4 flex items-center justify-between shrink-0">
        <button onClick={onBack} className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all font-black text-[10px] uppercase tracking-widest text-slate-400 hover:text-white">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </button>
        <div className="flex flex-col items-center">
           <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 leading-none mb-1">Sala de Interação</span>
           <span className="text-[9px] font-bold opacity-30 tracking-[0.2em] uppercase">Voz #{post.id.substring(0,6)}</span>
        </div>
        <div className="flex items-center gap-3">
          {post.authorId === 'me' && (
            <button 
              onClick={() => setIsCommentsEnabled(!isCommentsEnabled)}
              className={`p-2.5 rounded-xl border transition-all ${isCommentsEnabled ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-rose-500/10 border-rose-500/20 text-rose-500'}`}
            >
              {isCommentsEnabled ? <MessageCircle className="w-5 h-5" /> : <UserX className="w-5 h-5" />}
            </button>
          )}
          <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col items-center pt-8 pb-40">
        <div className="w-full max-w-4xl px-6 space-y-12">
          {/* Main Content Render */}
          <div className="bg-slate-900/40 rounded-[3.5rem] p-10 border border-white/5 shadow-2xl space-y-8 animate-in zoom-in-95 duration-700">
            <div className="flex items-center justify-between">
               <div 
                 onClick={(e) => { e.stopPropagation(); onProfileClick(post.authorId); }} 
                 className="flex items-center gap-4 cursor-pointer group/author"
               >
                  <div className="relative">
                    <img src={post.author.avatar} className="w-16 h-16 rounded-full border-4 border-slate-800 group-hover/author:border-indigo-500 transition-all shadow-xl object-cover" alt="" />
                    {post.author.isVerified && <div className="absolute -bottom-1 -right-1 bg-blue-500 p-1 rounded-full"><CheckCircle2 className="w-3 h-3 text-white" /></div>}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tight group-hover/author:text-indigo-400 transition-colors">{post.author.displayName}</h3>
                    <p className="text-indigo-400 font-bold text-xs">@{post.author.username}</p>
                  </div>
               </div>
               <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-950/50 px-5 py-2.5 rounded-2xl border border-white/5 shadow-inner">
                 {post.timestamp} • {post.privacy}
               </div>
            </div>

            {/* Mídia em destaque na Sala de Interação - Clique abre tela cheia */}
            <div 
              onClick={() => setIsFullScreen(true)}
              className="rounded-[3rem] overflow-hidden border border-white/10 bg-black aspect-video relative group shadow-2xl cursor-pointer flex items-center justify-center"
            >
               {post.type === 'image' && post.mediaUrl && (
                 <img 
                   src={post.mediaUrl} 
                   className="max-w-full max-h-full object-contain group-hover:scale-[1.02] transition-transform duration-[1.5s]" 
                   style={post.visualMetadata ? { filter: `brightness(${post.visualMetadata.brightness}) contrast(${post.visualMetadata.contrast}) saturate(${post.visualMetadata.saturation})` } : {}}
                   alt="Destaque Interação"
                 />
               )}
               {post.type === 'text' && (
                 <div 
                   className="w-full h-full p-16 flex flex-col justify-center text-center transition-all group-hover:scale-105" 
                   style={{ 
                     backgroundColor: post.textMetadata?.backgroundColor || '#0f172a', 
                     color: post.textMetadata?.color || '#ffffff', 
                     fontFamily: post.textMetadata?.fontFamily || 'Inter',
                     textAlign: post.textMetadata?.alignment || 'center',
                     padding: post.textMetadata?.padding ? `${post.textMetadata.padding}px` : '64px',
                     lineHeight: post.textMetadata?.lineHeight || 1.5
                   }}
                 >
                    {post.caption && (
                      <h2 className="font-black text-4xl mb-4 tracking-tighter" style={{ fontSize: (post.textMetadata?.fontSize || 32) * 1.2 }}>
                        {post.caption}
                      </h2>
                    )}
                    <p className="font-bold text-xl leading-relaxed opacity-90">
                      {post.content}
                    </p>
                 </div>
               )}
               {(post.type === 'video' || post.type === 'audio') && (
                 <>
                  {post.mediaUrl && <img src={post.mediaUrl} className="w-full h-full object-cover opacity-50" alt="" />}
                  <div className="absolute inset-0 flex items-center justify-center">
                      <button className="w-20 h-20 bg-white/10 backdrop-blur-3xl rounded-full flex items-center justify-center border border-white/20 hover:scale-110 transition-transform shadow-2xl">
                        <Play className="w-8 h-8 text-white fill-current translate-x-1" />
                      </button>
                  </div>
                 </>
               )}
               
               <div className="absolute top-6 right-6 p-3 bg-black/40 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                 <Maximize2 className="w-5 h-5" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Tela Cheia</span>
               </div>
            </div>

            {/* Legenda escrita abaixo da mídia na sala de interação */}
            {post.caption && post.type !== 'text' && (
              <div className="px-6 py-4 bg-slate-900/60 rounded-3xl border border-white/5">
                <p className="text-lg font-medium text-slate-200 leading-relaxed italic">
                  "{post.caption}"
                </p>
              </div>
            )}

            <div className="flex items-center justify-between px-6 py-4 bg-slate-950/30 rounded-[2rem] border border-white/5">
              <div className="flex items-center gap-10">
                 <button onClick={() => setLiked(!liked)} className={`flex items-center gap-3 transition-all ${liked ? 'text-rose-500 scale-110' : 'text-slate-500'}`}>
                    <Heart className={`w-8 h-8 ${liked ? 'fill-current' : ''}`} />
                    <span className="font-black text-sm">{post.likes + (liked ? 1 : 0)}</span>
                 </button>
                 <div className="flex items-center gap-3 text-indigo-400">
                    <MessageCircle className="w-8 h-8" />
                    <span className="font-black text-sm">{comments.length}</span>
                 </div>
                 <button className="flex items-center gap-3 text-slate-500 hover:text-emerald-500 transition-colors">
                    <Repeat2 className="w-8 h-8" />
                    <span className="font-black text-sm">{post.reposts}</span>
                 </button>
              </div>
              <button className="p-3.5 bg-slate-800 rounded-2xl text-slate-400 hover:text-white transition-all hover:rotate-12"><Share2 className="w-6 h-6" /></button>
            </div>
          </div>

          <div className="space-y-10">
             <div className="flex items-center justify-between px-4">
                <h4 className="text-2xl font-black flex items-center gap-4 tracking-tight">
                   <div className="p-3 bg-indigo-500/10 rounded-2xl">
                    <MessageCircle className="w-7 h-7 text-indigo-500" />
                   </div>
                   Vozes da Comunidade
                </h4>
                {!isCommentsEnabled ? (
                  <div className="flex items-center gap-3 px-5 py-2.5 bg-rose-500/10 border border-rose-500/20 rounded-2xl animate-pulse">
                    <AlertCircle className="w-4 h-4 text-rose-500" />
                    <span className="text-[10px] font-black uppercase text-rose-500 tracking-widest">Bloqueado pelo Autor</span>
                  </div>
                ) : (
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{comments.length} Comentários</span>
                )}
             </div>

             <div className="space-y-6">
                {isCommentsEnabled ? (
                  comments.length > 0 ? (
                    comments.map(c => renderComment(c))
                  ) : (
                    <div className="text-center py-20 bg-slate-900/20 rounded-[3rem] border border-dashed border-slate-800">
                       <MessageCircle className="w-12 h-12 text-slate-800 mx-auto mb-4" />
                       <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Nenhuma voz aqui ainda.</p>
                       <p className="text-[10px] text-slate-600 mt-2">Seja o primeiro a ecoar sua opinião.</p>
                    </div>
                  )
                ) : (
                  <div className="text-center py-20 grayscale opacity-40">
                     <UserX className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                     <p className="text-slate-500 font-black uppercase text-sm tracking-widest">Privacidade Ativa</p>
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>

      {isCommentsEnabled && (
        <div className="bg-slate-950/80 backdrop-blur-2xl border-t border-white/5 p-6 pb-12 fixed bottom-0 inset-x-0 z-50">
           <div className="max-w-4xl mx-auto space-y-4">
              {replyTo && (
                <div className="flex items-center justify-between bg-indigo-600/10 p-3 px-5 rounded-2xl border border-indigo-500/20 animate-in slide-in-from-bottom-2">
                   <div className="flex items-center gap-3">
                     <CornerDownRight className="w-4 h-4 text-indigo-400" />
                     <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Respondendo a @{replyTo.author.username}</span>
                   </div>
                   <button onClick={() => setReplyTo(null)} className="p-1 hover:bg-indigo-500/20 rounded-lg transition-colors"><X className="w-4 h-4 text-indigo-400" /></button>
                </div>
              )}
              
              {recordedAudio && (
                <div className="flex items-center gap-3 bg-emerald-600/10 p-4 rounded-2xl border border-emerald-500/20 animate-in slide-in-from-bottom-2">
                   <Volume2 className="w-5 h-5 text-emerald-400" />
                   <div className="flex-1 h-2 bg-emerald-500/20 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-full animate-pulse" />
                   </div>
                   <button onClick={() => setRecordedAudio(null)} className="text-rose-400 p-2 hover:bg-rose-500/10 rounded-xl transition-all"><Trash2 className="w-5 h-5" /></button>
                </div>
              )}

              <div className="flex items-center gap-4">
                 <button 
                   onMouseDown={startRecording} onMouseUp={stopRecording}
                   className={`p-5 rounded-3xl transition-all shadow-xl ${isRecording ? 'bg-rose-600 animate-pulse text-white scale-110' : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-indigo-400 active:scale-95'}`}
                 >
                    <Mic className="w-7 h-7" />
                 </button>
                 <div className="flex-1 relative group">
                    <input 
                      type="text" 
                      maxLength={500}
                      value={commentText}
                      onChange={e => setCommentText(e.target.value)}
                      placeholder={isRecording ? 'Capturando voz...' : 'O que você tem a dizer?'}
                      className="w-full bg-slate-900 border border-slate-800 rounded-[2rem] py-5 px-8 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500/40 outline-none transition-all text-sm font-medium placeholder:text-slate-600"
                    />
                    <div className="absolute right-6 bottom-[-20px] text-[8px] font-black text-slate-700 uppercase tracking-widest">{commentText.length} / 500</div>
                 </div>
                 <button 
                   onClick={handleSendComment}
                   disabled={(!commentText.trim() && !recordedAudio) || isRecording}
                   className="p-5 bg-yellow-400 text-slate-950 rounded-3xl font-black disabled:opacity-30 disabled:grayscale hover:bg-yellow-300 active:scale-95 transition-all shadow-2xl shadow-yellow-400/20"
                 >
                    <Send className="w-7 h-7" />
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default PostDetailView;
