
import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Mic, Sparkles, ShieldCheck, Loader2 } from 'lucide-react';
import { PaySettings, ChatMessagePay } from '../types';
import { getPayResponseStream } from '../services/geminiService';

interface PayAssistantProps {
  settings: PaySettings;
  onUpdateSettings: (settings: PaySettings) => void;
  isOpen: boolean;
  onClose: () => void;
}

const PayAssistant: React.FC<PayAssistantProps> = ({ settings, isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessagePay[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { id: '1', role: 'pay', text: '🇲🇿 Salve! Sou o Pay. Como posso fortalecer sua voz hoje?', timestamp: Date.now() }
      ]);
    }
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [isOpen, messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMsg: ChatMessagePay = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    const payMsgId = (Date.now() + 1).toString();
    const payMsg: ChatMessagePay = {
      id: payMsgId,
      role: 'pay',
      text: '',
      timestamp: Date.now()
    };
    
    setMessages(prev => [...prev, payMsg]);

    try {
      let fullText = '';
      const stream = getPayResponseStream(userMsg.text);
      
      for await (const chunk of stream) {
        fullText += chunk;
        setMessages(prev => prev.map(m => m.id === payMsgId ? { ...m, text: fullText } : m));
      }
    } catch (err) {
      setMessages(prev => prev.map(m => m.id === payMsgId ? { ...m, text: "Erro ao conectar com a IA." } : m));
    } finally {
      setIsTyping(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300" 
      onClick={onClose}
    >
      <div 
        className="bg-slate-900 border border-white/10 w-full max-w-xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col h-[700px] max-h-[90vh] cursor-default animate-in slide-in-from-bottom-12 duration-500" 
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-slate-950/40">
           <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center animate-pulse-ring">
                  <Bot className="w-7 h-7 text-slate-950" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-4 border-slate-900" />
              </div>
              <div>
                <h3 className="font-black text-white text-xl tracking-tight">Pay Assistant</h3>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3 h-3 text-emerald-500" />
                  <span className="text-[8px] font-black uppercase text-emerald-500 tracking-widest">IA Protegida MZ</span>
                </div>
              </div>
           </div>
           <button onClick={onClose} className="p-3 bg-white/5 hover:bg-white/10 text-slate-500 hover:text-white rounded-2xl transition-all"><X className="w-6 h-6" /></button>
        </div>
        
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar bg-slate-950/20">
           <div className="flex flex-col items-center py-4 opacity-30 text-center">
              <Sparkles className="w-8 h-8 mb-2 text-yellow-400" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em]">O Pay está ouvindo o seu contexto</p>
           </div>

           {messages.map(msg => (
             <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                <div className={`max-w-[85%] px-6 py-4 rounded-[2rem] shadow-xl ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-100 border border-white/5 rounded-tl-none'}`}>
                   <p className="text-sm leading-relaxed font-medium whitespace-pre-wrap">{msg.text || (isTyping && msg.role === 'pay' ? '...' : '')}</p>
                   <div className="mt-2 flex justify-end">
                      <span className="text-[8px] font-black uppercase opacity-40">{new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                   </div>
                </div>
             </div>
           ))}
           <div ref={scrollRef} />
        </div>
        
        {/* Input Area */}
        <div className="p-8 border-t border-white/5 bg-slate-950/40">
           <div className="flex items-center gap-4">
              <div className="flex-1 relative group">
                <input 
                  type="text" 
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Escreva sua dúvida aqui..." 
                  className="w-full bg-slate-900 border border-white/5 rounded-2xl py-4 px-6 text-sm font-medium focus:ring-4 focus:ring-yellow-400/10 outline-none transition-all"
                  disabled={isTyping}
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-yellow-400 transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
              </div>
              <button 
                onClick={handleSendMessage}
                disabled={isTyping || !inputText.trim()}
                className="p-4 bg-yellow-400 text-slate-950 rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
              >
                {isTyping ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PayAssistant;
