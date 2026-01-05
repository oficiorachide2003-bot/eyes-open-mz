
import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle2, Grid, Headphones, ArrowLeft, Settings, X, Save, MapPin, Tag, Bot, Camera, Image as ImageIcon
} from 'lucide-react';
import AudioPostCard from '../components/AudioPostCard';
import { Post, User } from '../types';

const ProfileView: React.FC<{userId?: string, onPostDetailClick?: (p: Post) => void, onAudioDetailClick?: (p: Post) => void, onBack?: () => void}> = ({ userId, onPostDetailClick, onAudioDetailClick, onBack }) => {
  const currentSession = JSON.parse(localStorage.getItem('eyes_open_session') || '{}');
  const isMe = userId === 'me' || userId === currentSession.id;
  const [isEditing, setIsEditing] = useState(false);
  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);

  // Edit States
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editAvatar, setEditAvatar] = useState('');
  const [editCover, setEditCover] = useState('');
  const [editColor, setEditColor] = useState('#ffffff');
  const [displayedFeedback, setDisplayedFeedback] = useState('');
  
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const typewriterRef = useRef<any>(null);

  const triggerPay = (msg: string) => {
    if (typewriterRef.current) clearInterval(typewriterRef.current);
    setDisplayedFeedback('');
    let i = 0;
    typewriterRef.current = setInterval(() => {
      if (i < msg.length) {
        setDisplayedFeedback(prev => prev + msg[i]);
        i++;
      } else {
        clearInterval(typewriterRef.current);
      }
    }, 10); // Velocidade do Pay: 10ms
  };

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('eyes_open_users') || '[]');
    const targetId = userId === 'me' ? currentSession.id : userId;
    const found = users.find((u: any) => u.id === targetId);
    if (found) {
      setProfileUser(found);
      setEditName(found.displayName);
      setEditBio(found.bio);
      setEditAvatar(found.avatar);
      setEditCover(found.coverImage || 'https://images.unsplash.com/photo-1557683311-eac922347aa1?w=1200');
      setEditColor(found.nameColor || '#ffffff');
      const allPosts = JSON.parse(localStorage.getItem('user_posts') || '[]');
      setPosts(allPosts.filter((p: Post) => p.authorId === found.id));
    }
  }, [userId]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'cover') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = reader.result as string;
        if (type === 'avatar') { 
          setEditAvatar(res); 
          triggerPay("Excelente clique! Esta foto ficou muito boa para seu perfil!"); 
        } else { 
          setEditCover(res); 
          triggerPay("Essa capa da galeria dá um ar muito mais profissional ao teu perfil!"); 
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const save = () => {
    if (!profileUser) return;
    const users = JSON.parse(localStorage.getItem('eyes_open_users') || '[]');
    const updated = users.map((u: any) => u.id === profileUser.id ? { ...u, displayName: editName, bio: editBio, avatar: editAvatar, coverImage: editCover, nameColor: editColor } : u);
    localStorage.setItem('eyes_open_users', JSON.stringify(updated));
    const newUser = { ...profileUser, displayName: editName, bio: editBio, avatar: editAvatar, coverImage: editCover, nameColor: editColor };
    setProfileUser(newUser);
    if (isMe) localStorage.setItem('eyes_open_session', JSON.stringify(newUser));
    setIsEditing(false);
    triggerPay("Identidade ecoada com sucesso em Moçambique!");
  };

  if (!profileUser) return <div className="p-20 text-center font-black animate-pulse uppercase tracking-widest text-dynamic-accent">Ecoando Identidade...</div>;

  return (
    <div className="space-y-8 animate-fade-in pb-24 relative">
      {/* MODAL DO ESTÚDIO DE IDENTIDADE */}
      {isEditing && (
        <div 
          className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-6 cursor-pointer" 
          onClick={() => setIsEditing(false)}
        >
           <div 
             className="bg-slate-900 border border-white/10 w-full max-w-5xl rounded-[4rem] p-10 flex flex-col h-[90vh] relative shadow-2xl cursor-default overflow-hidden animate-in zoom-in-95 duration-300" 
             onClick={e => e.stopPropagation()}
           >
              <button onClick={() => setIsEditing(false)} className="absolute top-10 right-10 p-4 bg-white/5 rounded-full text-slate-500 hover:text-white transition-all hover:rotate-90"><X className="w-8 h-8" /></button>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 space-y-12">
                 <h3 className="text-5xl font-black text-white tracking-tighter">Estúdio de Identidade</h3>
                 
                 {displayedFeedback && (
                    <div className="bg-yellow-400 text-slate-950 p-6 rounded-[2.5rem] flex items-center gap-4 animate-in slide-in-from-top-4 shadow-xl">
                       <Bot className="w-8 h-8 shrink-0" />
                       <p className="text-xs font-black uppercase leading-tight">{displayedFeedback}</p>
                    </div>
                 )}

                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-10">
                       <div className="space-y-6">
                          <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Visual da Galeria</h4>
                          <div className="relative group cursor-pointer" onClick={() => coverInputRef.current?.click()}>
                             <input type="file" ref={coverInputRef} className="hidden" accept="image/*" onChange={e => handleFile(e, 'cover')} />
                             <div className="h-48 w-full bg-slate-800 rounded-[3rem] overflow-hidden relative border border-white/5 group-hover:border-dynamic-accent/50 transition-all">
                                <img src={editCover} className="w-full h-full object-cover opacity-60" />
                                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                                   <ImageIcon className="w-10 h-10 text-white/50" />
                                   <span className="text-[8px] font-black uppercase text-white/30 tracking-widest">Alterar Capa Real</span>
                                </div>
                             </div>
                             <div className="absolute -bottom-8 left-10">
                                <div className="relative group/avatar cursor-pointer" onClick={e => { e.stopPropagation(); avatarInputRef.current?.click(); }}>
                                   <input type="file" ref={avatarInputRef} className="hidden" accept="image/*" onChange={e => handleFile(e, 'avatar')} />
                                   <img src={editAvatar} className="w-24 h-24 rounded-[2rem] border-4 border-slate-950 shadow-2xl bg-slate-800 object-cover" />
                                   <div className="absolute inset-0 bg-black/40 rounded-[2rem] opacity-0 group-hover/avatar:opacity-100 flex flex-col items-center justify-center transition-opacity">
                                      <Camera className="w-6 h-6 text-white" />
                                   </div>
                                </div>
                             </div>
                          </div>
                       </div>

                       <div className="space-y-6 pt-10">
                          <div className="flex items-center justify-between">
                             <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Cor Nominal</h4>
                             <input type="color" value={editColor} onChange={e => setEditColor(e.target.value)} className="w-8 h-8 rounded-full cursor-pointer bg-transparent border-none" />
                          </div>
                          <div className="grid grid-cols-6 gap-2">
                             {['#ffffff', '#fde047', '#ef4444', '#3b82f6', '#10b981', '#a855f7'].map(c => (
                               <button 
                                 key={c} 
                                 onClick={() => setEditColor(c)} 
                                 className={`w-full aspect-square rounded-xl border-2 transition-all ${editColor === c ? 'border-white scale-110' : 'border-transparent'}`} 
                                 style={{ backgroundColor: c }} 
                               />
                             ))}
                          </div>
                       </div>

                       <div className="space-y-4">
                          <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Biografia</h4>
                          <textarea 
                            value={editBio} 
                            onChange={e => setEditBio(e.target.value)} 
                            className="w-full bg-black/40 border border-white/5 rounded-3xl py-6 px-8 text-white font-bold h-40 resize-none outline-none focus:ring-4 focus:ring-dynamic-accent/10" 
                            placeholder="Conte sua história no MZ..."
                          />
                       </div>
                    </div>

                    <div className="space-y-10">
                       <div className="space-y-6">
                          <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Nome de Exibição</h4>
                          <input 
                            type="text" 
                            value={editName} 
                            onChange={e => setEditName(e.target.value)} 
                            className="w-full bg-black/40 border border-white/5 rounded-2xl py-5 px-8 text-white font-bold outline-none focus:ring-4 focus:ring-dynamic-accent/10" 
                          />
                       </div>
                       
                       <div className="p-10 bg-black/20 rounded-[3rem] border border-white/5 text-center space-y-6">
                          <div className="w-20 h-20 bg-dynamic-accent/10 rounded-[2rem] flex items-center justify-center mx-auto">
                            <Bot className="w-10 h-10 text-dynamic-accent" />
                          </div>
                          <div className="space-y-2">
                             <p className="text-sm font-black text-white uppercase tracking-tight">Monitoramento Pay</p>
                             <p className="text-[10px] font-black uppercase text-slate-500 leading-relaxed">O Pay monitora sua segurança digital em tempo real. Cada alteração é criptografada.</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="pt-8 flex gap-4">
                 <button onClick={() => setIsEditing(false)} className="flex-1 py-6 bg-slate-800 text-slate-400 rounded-[2rem] font-black uppercase text-xs tracking-widest hover:bg-slate-700 transition-all">Descartar</button>
                 <button onClick={save} className="flex-[2] py-6 bg-dynamic-accent text-slate-950 rounded-[2rem] font-black uppercase text-xs tracking-widest shadow-dynamic-glow hover:scale-105 transition-all flex items-center justify-center gap-3">
                    <Save className="w-6 h-6" /> Ecoar Perfil
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* VIEW DE PERFIL PADRÃO */}
      <div className="relative">
        <div className="h-80 w-full bg-slate-900 rounded-[4rem] overflow-hidden relative border border-slate-800 shadow-2xl">
           <img src={profileUser.coverImage || 'https://images.unsplash.com/photo-1557683311-eac922347aa1?w=1200'} className="w-full h-full object-cover opacity-60" />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
           {onBack && <button onClick={onBack} className="absolute top-8 left-8 p-3.5 bg-black/40 backdrop-blur-xl border border-white/10 rounded-[1.25rem] text-white hover:bg-black/60 transition-all"><ArrowLeft className="w-5 h-5" /></button>}
        </div>
        
        <div className="px-10 -mt-28 relative z-20 flex flex-col md:flex-row md:items-end gap-10">
          <div className="w-52 h-52 rounded-[3.5rem] border-[12px] border-slate-950 shadow-2xl bg-slate-900 overflow-hidden relative">
            <img src={profileUser.avatar} className="w-full h-full object-cover" />
            <div className="absolute bottom-4 right-4 w-10 h-10 bg-emerald-500 rounded-full border-8 border-slate-950" />
          </div>
          
          <div className="flex-1 pb-6 space-y-3">
            <div className="flex items-center gap-4">
              <h2 className="text-6xl font-black tracking-tighter" style={{ color: profileUser.nameColor || '#ffffff' }}>{profileUser.displayName}</h2>
              {profileUser.isVerified && <CheckCircle2 className="w-8 h-8 text-blue-500" />}
            </div>
            <p className="text-2xl font-black text-indigo-400">@{profileUser.username} • {profileUser.gender === 'male' ? '♂️ Observador' : '♀️ Observadora'}</p>
          </div>
          
          {isMe && (
            <button 
              onClick={() => setIsEditing(true)} 
              className="px-10 py-5 bg-slate-900 border border-slate-800 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-slate-800 shadow-xl flex items-center gap-3 transition-all active:scale-95"
            >
              <Settings className="w-5 h-5 text-dynamic-accent" /> Editar Identidade
            </button>
          )}
        </div>
      </div>
      
      <div className="py-12 px-6 space-y-8 max-w-4xl mx-auto">
        {posts.length > 0 ? (
          posts.map(p => <AudioPostCard key={p.id} post={p} onPostDetailClick={onPostDetailClick} onAudioDetailClick={onAudioDetailClick} />)
        ) : (
          <div className="text-center py-20 opacity-10">
            <p className="font-black uppercase tracking-widest">Nenhuma voz ecoada ainda</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileView;
