
import React, { useState, useEffect, useRef } from 'react';
import { 
  User, Lock, AlertCircle, Loader2, Phone,
  ChevronRight, KeyRound, Bot, Sparkles, ShieldCheck,
  ArrowLeft, LogIn, UserPlus, X, Trash2,
  Users
} from 'lucide-react';
import Logo from '../components/Logo';
import { User as UserType, Gender } from '../types';

interface AuthViewProps {
  onLogin: (user: UserType, isNew?: boolean) => void;
  initialMode?: 'login' | 'register' | 'welcome';
}

const AuthView: React.FC<AuthViewProps> = ({ onLogin, initialMode = 'welcome' }) => {
  const [viewState, setViewState] = useState<'welcome' | 'form'>(initialMode === 'welcome' ? 'welcome' : 'form');
  const [mode, setMode] = useState<'login' | 'register'>(initialMode === 'welcome' ? 'login' : initialMode);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedAccounts, setSavedAccounts] = useState<any[]>([]);

  // Form states
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [gender, setGender] = useState<Gender | null>(null);

  const [payMessage, setPayMessage] = useState<string | null>(null);
  const [payEmoji, setPayEmoji] = useState('👋');
  const payTimerRef = useRef<any>(null);

  useEffect(() => {
    const usersDb = JSON.parse(localStorage.getItem('eyes_open_users') || '[]');
    setSavedAccounts(usersDb);
  }, []);

  const triggerPay = (message: string, emoji: string = '🤖') => {
    if (payTimerRef.current) clearTimeout(payTimerRef.current);
    setPayMessage(message);
    setPayEmoji(emoji);
    payTimerRef.current = setTimeout(() => setPayMessage(null), 6000);
  };

  const validatePhone = (num: string) => {
    const clean = num.replace(/\s/g, '');
    return /^(?:\+258)?8[2-7]\d{7}$/.test(clean);
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const cleanPhone = phone.replace(/\s/g, '').replace('+258', '');
    const usersDb = JSON.parse(localStorage.getItem('eyes_open_users') || '[]');

    if (!validatePhone(phone)) {
      triggerPay("😅 Esse número ficou estranho… aqui só aceitamos Moçambique 🇲🇿", "⚠️");
      setError("Número inválido.");
      setIsLoading(false);
      return;
    }

    if (mode === 'register' && !gender) {
      triggerPay("🧐 Opa! Esqueceste de nos dizer se és um observador ♂️ ou uma observadora ♀️!", "🚻");
      setError("Selecione seu gênero.");
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      const existingUser = usersDb.find((u: any) => u.phone === cleanPhone);

      if (mode === 'register') {
        if (existingUser) {
          triggerPay(`😄 Ei! Esse número já tem conta, não queremos clones por aqui!`, "🚫");
          setError("Este número já possui uma conta ativa.");
          setIsLoading(false);
          return;
        }

        const newUser: UserType = {
          id: `u${Date.now()}`,
          username: name.toLowerCase().replace(/\s/g, '_'),
          displayName: name,
          gender: gender!,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
          isVerified: false,
          bio: 'Novo observador na Eyes Open MZ.',
          connectionStatus: 'none',
          friendStatus: 'none',
          deletionCount: 0,
          stats: { followers: 0, following: 0, posts: 0, views: 0, plays: 0 }
        };

        const userDataForAuth = { ...newUser, phone: cleanPhone, code };
        localStorage.setItem('eyes_open_users', JSON.stringify([...usersDb, userDataForAuth]));
        onLogin(newUser, true);
      } else {
        if (!existingUser) {
          triggerPay("😄 Ops! Esse número não está registrado aqui ainda. Quer criar uma conta nova?", "🤔");
          setError("Número não cadastrado.");
          setIsLoading(false);
          return;
        }

        if (existingUser.code !== code) {
          triggerPay("Esse número já tem conta, mas a senha está errada! Tenta de novo 😉", "😅");
          setError("PIN incorreto.");
          setIsLoading(false);
          return;
        }

        onLogin(existingUser, false);
      }
    }, 1200);
  };

  const deleteSavedAccount = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Tem certeza que deseja remover esta conta salva do dispositivo?")) {
      const usersDb = JSON.parse(localStorage.getItem('eyes_open_users') || '[]');
      const filtered = usersDb.filter((u: any) => u.id !== id);
      localStorage.setItem('eyes_open_users', JSON.stringify(filtered));
      setSavedAccounts(filtered);
    }
  };

  if (viewState === 'welcome') {
    return (
      <div className="fixed inset-0 z-[200] bg-slate-950 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-black to-black" />
        <div className="relative z-10 space-y-12 animate-in zoom-in duration-700 w-full max-w-lg">
          <Logo size="lg" className="mx-auto" showText={false} />
          <div className="space-y-4">
            <h1 className="text-5xl font-black text-white tracking-tighter">Eyes Open MZ</h1>
            <p className="text-slate-500 font-medium max-w-xs mx-auto text-sm uppercase tracking-widest leading-relaxed">Conecte-se à maior rede de observação real de Moçambique.</p>
          </div>
          <div className="flex flex-col gap-4 w-full">
            <button onClick={() => { setMode('login'); setViewState('form'); }} className="w-full py-6 bg-slate-900 border border-slate-800 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.3em] hover:bg-slate-800 transition-all shadow-2xl flex items-center justify-center gap-3">
              <LogIn className="w-5 h-5 text-indigo-400" /> Entrar
            </button>
            <button onClick={() => { setMode('register'); setViewState('form'); }} className="w-full py-6 bg-dynamic-accent text-slate-950 rounded-[2rem] font-black uppercase text-xs tracking-[0.3em] shadow-dynamic-glow hover:scale-105 transition-all flex items-center justify-center gap-3">
              <UserPlus className="w-5 h-5" /> Criar Conta
            </button>
          </div>
          {savedAccounts.length > 0 && (
            <div className="pt-10 space-y-6 animate-in slide-in-from-bottom-4 duration-1000">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Contas Salvas</p>
              <div className="flex flex-wrap justify-center gap-6">
                {savedAccounts.map(acc => (
                  <button key={acc.id} onClick={() => { setPhone(acc.phone); setMode('login'); setViewState('form'); }} className="group flex flex-col items-center gap-3 relative">
                    <div className="relative">
                      <img src={acc.avatar} className="w-20 h-20 rounded-[1.75rem] border-2 border-slate-800 group-hover:border-dynamic-accent transition-all object-cover shadow-2xl" alt="" />
                      <button onClick={(e) => deleteSavedAccount(acc.id, e)} className="absolute -top-2 -right-2 p-1.5 bg-rose-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"><Trash2 className="w-3 h-3" /></button>
                    </div>
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{acc.displayName.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950 flex items-center justify-center p-6 overflow-y-auto">
      {payMessage && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[210] animate-in slide-in-from-top-8 w-full max-w-md px-4">
           <div className="bg-yellow-400 text-slate-950 p-6 rounded-[2.5rem] shadow-2xl flex items-center gap-4 border-b-4 border-yellow-600 relative overflow-hidden">
              <span className="text-3xl shrink-0">{payEmoji}</span>
              <p className="text-xs font-black uppercase tracking-tight leading-tight">{payMessage}</p>
           </div>
        </div>
      )}

      <div className="w-full max-w-xl relative animate-in fade-in zoom-in-95 duration-500">
        <button onClick={() => setViewState('welcome')} className="absolute -top-16 left-0 text-slate-500 hover:text-white flex items-center gap-2 font-black uppercase text-[10px] tracking-widest transition-all">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </button>

        <div className="bg-slate-900/60 backdrop-blur-3xl border border-white/5 p-10 rounded-[3.5rem] shadow-2xl space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-black text-white tracking-tighter">{mode === 'login' ? 'Ecoar Sessão' : 'Abrir os Olhos'}</h2>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-2">{mode === 'login' ? 'Bem-vindo de volta' : 'Crie sua identidade real'}</p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-2xl flex items-center gap-3 text-rose-500 text-[10px] font-black uppercase tracking-widest">
                <AlertCircle className="w-5 h-5" /> {error}
              </div>
            )}

            {mode === 'register' && (
              <>
                <div className="relative group">
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-dynamic-accent transition-colors" />
                  <input type="text" placeholder="Nome Completo" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-black/40 border border-white/5 rounded-[1.5rem] py-5 pl-16 pr-6 text-white font-bold outline-none focus:ring-4 focus:ring-dynamic-accent/10 transition-all" />
                </div>

                <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-4">Gênero</p>
                  <div className="grid grid-cols-2 gap-4">
                    <button type="button" onClick={() => setGender('male')} className={`flex items-center justify-center gap-3 py-5 rounded-2xl border transition-all ${gender === 'male' ? 'bg-blue-500 border-blue-400 text-white shadow-xl' : 'bg-black/40 border-white/5 text-slate-500'}`}>
                      <span className="text-xl">♂️</span> <span className="font-black uppercase text-xs">Masculino</span>
                    </button>
                    <button type="button" onClick={() => setGender('female')} className={`flex items-center justify-center gap-3 py-5 rounded-2xl border transition-all ${gender === 'female' ? 'bg-rose-500 border-rose-400 text-white shadow-xl' : 'bg-black/40 border-white/5 text-slate-500'}`}>
                      <span className="text-xl">♀️</span> <span className="font-black uppercase text-xs">Feminino</span>
                    </button>
                  </div>
                </div>
              </>
            )}

            <div className="relative group">
              <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-dynamic-accent transition-colors" />
              <input type="tel" placeholder="Número MZ (82, 84, 85...)" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-black/40 border border-white/5 rounded-[1.5rem] py-5 pl-16 pr-6 text-white font-bold outline-none focus:ring-4 focus:ring-dynamic-accent/10 transition-all" />
            </div>

            <div className="relative group">
              <KeyRound className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-dynamic-accent transition-colors" />
              <input type="password" placeholder="PIN de Acesso" value={code} onChange={(e) => setCode(e.target.value)} className="w-full bg-black/40 border border-white/5 rounded-[1.5rem] py-5 pl-16 pr-6 text-white font-bold outline-none focus:ring-4 focus:ring-dynamic-accent/10 transition-all" />
            </div>

            <button type="submit" disabled={isLoading} className="w-full py-6 bg-dynamic-accent text-slate-950 rounded-[1.5rem] font-black uppercase text-sm tracking-[0.2em] shadow-dynamic-glow hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50">
              {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>{mode === 'login' ? 'Entrar' : 'Cadastrar'} <ChevronRight className="w-5 h-5" /></>}
            </button>
          </form>

          <div className="flex flex-col items-center gap-4 pt-4 border-t border-white/5">
             <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="text-indigo-400 font-black uppercase text-[10px] tracking-widest hover:text-indigo-300">
                {mode === 'login' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça Login'}
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthView;
