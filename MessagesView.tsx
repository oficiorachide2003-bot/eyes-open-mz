
import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, MoreVertical, Phone, Video, Send, Check, CheckCheck, 
  Paperclip, Smile, Mic, Lock, UserPlus, Clock, Mail, 
  Trash2, ShieldCheck, Pin, Volume2, ImageIcon, Camera, 
  Play, Pause, Info, UserX, Image as ImageIconLucide
} from 'lucide-react';
import { ChatMessage, User } from '../types';

const MessagesView: React.FC = () => {
  const [activeChat, setActiveChat] = useState<User | null>(null);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Simulação de Usuário Logado
  const me: User = {
    id: 'me',
    username: 'alex_rivers',
    displayName: 'Alex Rivers',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    isVerified: true,
    bio: 'Audio Architect',
    connectionStatus: 'friends',
    friendStatus: 'accepted',
    stats: { followers: 1200, following: 800, posts: 40, views: 1000, plays: 500 }
  };

  const contacts: User[] = [
    { id: 'u1', username: 'sofia_m', displayName: 'Sofia M.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia', isVerified: true, bio: '', connectionStatus: 'friends', friendStatus: 'accepted', stats: { followers: 0, following: 0, posts: 0, views: 0, plays: 0 } },
    { id: 'u2', username: 'lemei_r', displayName: 'Lemei Rivers', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lemei', isVerified: false, bio: '', connectionStatus: 'friends', friendStatus: 'accepted', stats: { followers: 0, following: 0, posts: 0, views: 0, plays: 0 } },
    { id: 'u3', username: 'voll_ng', displayName: 'Voll Ngihen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Voll', isVerified: true, bio: '', connectionStatus: 'none', friendStatus: 'none', stats: { followers: 0, following: 0, posts: 0, views: 0, plays: 0 } },
  ];

  // Carrega mensagens do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('chat_db');
    if (saved) setMessages(JSON.parse(saved));
    else {
      // Mensagens iniciais de exemplo
      const initial: ChatMessage[] = [
        { id: '1', senderId: 'u1', receiverId: 'me', text: 'Alex, viu o novo preset de áudio?', type: 'text', timestamp: Date.now() - 3600000, status: 'read' },
        { id: '2', senderId: 'me', receiverId: 'u1', text: 'Ainda não Sofia, vou checar agora!', type: 'text', timestamp: Date.now() - 3500000, status: 'read' }
      ];
      setMessages(initial);
      localStorage.setItem('chat_db', JSON.stringify(initial));
    }
  }, []);

  // Auto-scroll para a última mensagem
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeChat, isTyping]);

  const handleSendMessage = (type: 'text' | 'image' | 'audio' = 'text', mediaUrl?: string) => {
    if (!activeChat || (type === 'text' && !inputText.trim())) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'me',
      receiverId: activeChat.id,
      text: type === 'text' ? inputText : undefined,
      type,
      mediaUrl,
      timestamp: Date.now(),
      status: 'sent'
    };

    const updated = [...messages, newMessage];
    setMessages(updated);
    localStorage.setItem('chat_db', JSON.stringify(updated));
    setInputText('');

    // Simulação de resposta automática (Usuário Y respondendo ao Usuário X)
    if (type === 'text') {
      setTimeout(() => setIsTyping(true), 1000);
      setTimeout(() => {
        setIsTyping(false);
        const reply: ChatMessage = {
          id: (Date.now() + 1).toString(),
          senderId: activeChat.id,
          receiverId: 'me',
          text: `Entendi! Ecoando sua mensagem: "${inputText}"`,
          type: 'text',
          timestamp: Date.now(),
          status: 'sent'
        };
        const final = [...updated, reply];
        setMessages(final);
        localStorage.setItem('chat_db', JSON.stringify(final));
      }, 3000);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeChat) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleSendMessage('image', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const currentChatMessages = messages.filter(m => 
    (m.senderId === 'me' && m.receiverId === activeChat?.id) || 
    (m.senderId === activeChat?.id && m.receiverId === 'me')
  );

  return (
    <div className="h-[calc(100vh-160px)] flex bg-black/40 border border-slate-800 rounded-[3rem] overflow-hidden shadow-2xl animate-fade-in glass-panel">
      {/* Sidebar de Conversas */}
      <aside className="w-[380px] border-r border-slate-800 flex flex-col bg-slate-950/60 backdrop-blur-3xl">
        <div className="p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-white tracking-tight">Vozes</h1>
            <div className="flex gap-2">
              <button className="p-3 hover:bg-white/5 rounded-2xl transition-all text-slate-400 hover:text-white"><ShieldCheck className="w-5 h-5" /></button>
              <button className="p-3 hover:bg-white/5 rounded-2xl transition-all text-slate-400 hover:text-white"><MoreVertical className="w-5 h-5" /></button>
            </div>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-dynamic-accent transition-colors" />
            <input 
              type="text" 
              placeholder="Buscar conexões..." 
              className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-slate-200 focus:ring-4 focus:ring-dynamic-accent/10 outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar px-2 space-y-1">
          {contacts.map((contact) => (
            <div 
              key={contact.id}
              onClick={() => setActiveChat(contact)}
              className={`flex items-center gap-4 p-5 mx-2 rounded-[2rem] cursor-pointer transition-all hover:bg-white/5 group ${activeChat?.id === contact.id ? 'bg-dynamic-accent/10 border border-dynamic-accent/20' : 'border border-transparent'}`}
            >
              <div className="relative shrink-0">
                {/* Changed contact.name to contact.displayName to fix property access error */}
                <img 
                  src={contact.avatar} 
                  className="w-14 h-14 rounded-[1.25rem] bg-slate-800 border-2 border-slate-800 group-hover:border-dynamic-accent transition-all object-cover" 
                  alt={contact.displayName}
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-4 border-slate-950" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <p className="font-bold text-white truncate">{contact.displayName}</p>
                  <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest">Ativo</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-500 truncate font-medium">@{contact.username}</p>
                  {contact.friendStatus !== 'accepted' && <Lock className="w-3 h-3 text-slate-700" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Janela de Chat Principal */}
      <section className="flex-1 flex flex-col bg-slate-950/10 relative">
        {activeChat ? (
          <>
            {/* Header do Chat Ativo */}
            <header className="px-8 py-5 border-b border-white/5 flex items-center justify-between bg-black/20 backdrop-blur-2xl z-20">
              <div className="flex items-center gap-4">
                <div className="relative">
                   <img src={activeChat.avatar} className="w-12 h-12 rounded-[1rem] bg-slate-800 border-2 border-slate-700 object-cover" alt="" />
                   <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-4 border-slate-950" />
                </div>
                <div>
                  <p className="font-black text-xl text-white tracking-tight">{activeChat.displayName}</p>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-500">Ecoando em tempo real</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-3 text-slate-500 hover:text-white hover:bg-white/5 rounded-2xl transition-all"><Phone className="w-5 h-5" /></button>
                <button className="p-3 text-slate-500 hover:text-white hover:bg-white/5 rounded-2xl transition-all"><Video className="w-5 h-5" /></button>
                <div className="h-8 w-px bg-white/10 mx-2" />
                <button className="p-3 text-slate-500 hover:text-white hover:bg-white/5 rounded-2xl transition-all"><Info className="w-5 h-5" /></button>
              </div>
            </header>

            {/* Locked Content Overlay (Se não for amigo) */}
            {activeChat.friendStatus !== 'accepted' && (
              <div className="absolute inset-x-0 bottom-0 top-[89px] z-50 bg-slate-950/90 backdrop-blur-xl flex flex-col items-center justify-center p-10 text-center space-y-8 animate-in fade-in">
                 <div className="w-24 h-24 bg-slate-900 rounded-[2.5rem] flex items-center justify-center text-slate-600 border border-slate-800 shadow-2xl">
                    <Lock className="w-10 h-10" />
                 </div>
                 <div className="space-y-4 max-w-sm">
                    <h3 className="text-3xl font-black text-white">Círculo Privado</h3>
                    <p className="text-slate-400 font-medium">Você precisa ser amigo de <strong>{activeChat.displayName}</strong> para iniciar um fluxo de voz.</p>
                 </div>
                 <button className="px-10 py-4 bg-dynamic-accent text-slate-950 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 shadow-dynamic-glow active:scale-95 transition-all">
                    <UserPlus className="w-4 h-4" /> Solicitar Amizade
                 </button>
              </div>
            )}

            {/* Área de Mensagens Dinâmica */}
            <div className="flex-1 overflow-y-auto p-10 space-y-6 custom-scrollbar bg-[#020202]">
              <div className="flex flex-col items-center py-10 opacity-30">
                 <ShieldCheck className="w-8 h-8 mb-4" />
                 <p className="text-[10px] font-black uppercase tracking-[0.3em]">Criptografia de Ponta-a-Ponta MZ</p>
              </div>

              {currentChatMessages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                  <div className={`max-w-[70%] space-y-2`}>
                    <div className={`px-6 py-4 rounded-[2rem] shadow-xl relative ${msg.senderId === 'me' ? 'bg-dynamic-accent text-slate-950 rounded-tr-none' : 'bg-slate-900 text-slate-100 border border-white/5 rounded-tl-none'}`}>
                      
                      {msg.type === 'image' && (
                        <div className="mb-3 rounded-2xl overflow-hidden border border-black/10">
                          <img src={msg.mediaUrl} className="w-full max-h-60 object-cover" alt="Mídia MZ" />
                        </div>
                      )}

                      {msg.type === 'text' && (
                        <p className="text-lg leading-relaxed font-bold">{msg.text}</p>
                      )}

                      <div className={`flex items-center justify-end gap-2 mt-2 opacity-40`}>
                        <span className="text-[8px] font-black uppercase">{new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        {msg.senderId === 'me' && (
                          msg.status === 'read' ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start animate-in fade-in">
                   <div className="bg-slate-900 px-6 py-4 rounded-[2rem] rounded-tl-none border border-white/5 flex gap-1 items-center">
                      <div className="w-1.5 h-1.5 bg-dynamic-accent rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-dynamic-accent rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-dynamic-accent rounded-full animate-bounce [animation-delay:0.4s]" />
                   </div>
                </div>
              )}
              <div ref={scrollRef} />
            </div>

            {/* Barra de Entrada (Messenger Avançado) */}
            <footer className="p-8 bg-slate-950/60 border-t border-white/5 backdrop-blur-3xl z-20">
               <div className="flex items-center gap-4 max-w-5xl mx-auto">
                  
                  {/* Menu de Mídia */}
                  <div className="flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/5">
                    <button onClick={() => fileInputRef.current?.click()} className="p-3 text-slate-400 hover:text-dynamic-accent transition-all hover:bg-white/5 rounded-xl"><ImageIconLucide className="w-6 h-6" /></button>
                    <button className="p-3 text-slate-400 hover:text-dynamic-accent transition-all hover:bg-white/5 rounded-xl"><Camera className="w-6 h-6" /></button>
                    <button className="p-3 text-slate-400 hover:text-dynamic-accent transition-all hover:bg-white/5 rounded-xl"><Paperclip className="w-6 h-6" /></button>
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
                  </div>

                  {/* Input de Texto Dinâmico */}
                  <div className="flex-1 relative group">
                    <input 
                      type="text" 
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Fale alguma coisa..." 
                      className="w-full bg-slate-900/50 border border-slate-800 rounded-[1.75rem] py-4 px-8 text-lg text-slate-200 focus:ring-4 focus:ring-dynamic-accent/10 outline-none transition-all placeholder:text-slate-700 font-medium"
                    />
                    <button className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-600 hover:text-yellow-400 transition-colors">
                      <Smile className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Ações Primárias */}
                  {inputText.trim() ? (
                    <button 
                      onClick={() => handleSendMessage()}
                      className="p-5 bg-dynamic-accent text-slate-950 rounded-[1.75rem] shadow-dynamic-glow hover:scale-105 active:scale-95 transition-all"
                    >
                      <Send className="w-7 h-7" />
                    </button>
                  ) : (
                    <button 
                      className="p-5 bg-slate-900 border border-slate-800 text-dynamic-accent rounded-[1.75rem] hover:bg-slate-800 transition-all active:scale-95 group shadow-xl"
                    >
                      <Mic className="w-7 h-7 group-hover:scale-110 transition-transform" />
                    </button>
                  )}
               </div>
            </footer>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center gap-8">
             <div className="w-40 h-40 bg-slate-900 rounded-[4rem] flex items-center justify-center text-slate-800 border border-slate-800 shadow-2xl relative">
                <Mail className="w-16 h-16" />
                <div className="absolute inset-0 bg-dynamic-accent/5 rounded-full animate-pulse" />
             </div>
             <div className="max-w-xs space-y-4">
                <h2 className="text-4xl font-black text-white tracking-tighter">Fluxos de Voz</h2>
                <p className="text-slate-500 font-medium">Selecione uma alma conectada para iniciar um diálogo real em Moçambique.</p>
             </div>
             <div className="flex gap-3">
                <div className="px-5 py-2 bg-slate-900/50 rounded-full border border-slate-800 text-[9px] font-black uppercase tracking-widest text-slate-600">Totalmente Privado</div>
                <div className="px-5 py-2 bg-slate-900/50 rounded-full border border-slate-800 text-[9px] font-black uppercase tracking-widest text-slate-600">MZ-Shield v4</div>
             </div>
          </div>
        )}
      </section>

      {/* Opções de Lateral Direita (Contexto de Chat) */}
      {activeChat && (
        <aside className="hidden xl:flex w-[320px] bg-slate-950 border-l border-white/5 flex-col p-8 space-y-10">
           <div className="text-center space-y-4">
              <img src={activeChat.avatar} className="w-32 h-32 rounded-[2.5rem] mx-auto border-4 border-slate-900 shadow-2xl object-cover" alt="" />
              <div>
                <h3 className="text-xl font-black text-white">{activeChat.displayName}</h3>
                <p className="text-xs font-bold text-slate-500">@{activeChat.username}</p>
              </div>
           </div>

           <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-600">Opções de Voz</p>
              <div className="grid grid-cols-1 gap-2">
                 <button className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 transition-all font-bold text-sm">
                    <Pin className="w-4 h-4 text-dynamic-accent" /> Fixar Conversa
                 </button>
                 <button className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 transition-all font-bold text-sm">
                    <Volume2 className="w-4 h-4 text-emerald-400" /> Silenciar Fluxo
                 </button>
                 <button className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 transition-all font-bold text-sm">
                    <Trash2 className="w-4 h-4 text-rose-500" /> Limpar Histórico
                 </button>
                 <button className="w-full flex items-center gap-4 p-4 rounded-2xl bg-rose-500/5 hover:bg-rose-500/10 text-rose-500 transition-all font-bold text-sm border border-rose-500/10">
                    <UserX className="w-4 h-4" /> Bloquear Usuário
                 </button>
              </div>
           </div>

           <div className="bg-slate-900/50 p-6 rounded-[2rem] border border-white/5 text-center space-y-3">
              <ShieldCheck className="w-8 h-8 mx-auto text-emerald-500" />
              <p className="text-[10px] font-bold text-slate-400 leading-relaxed uppercase tracking-tighter">Sua conexão com {activeChat.displayName} está protegida por biometria comportamental.</p>
           </div>
        </aside>
      )}
    </div>
  );
};

export default MessagesView;
