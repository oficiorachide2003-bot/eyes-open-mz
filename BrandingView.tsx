
import React, { useState, useEffect } from 'react';
import { 
  Palette, Sun, Moon, Sparkles, Zap, Rocket, Download, 
  CheckCircle2, Loader2, Monitor, Layout, AlertCircle, Bot
} from 'lucide-react';

interface BrandingViewProps {
  onThemeChange: (theme: string) => void;
  currentTheme: string;
}

const BrandingView: React.FC<BrandingViewProps> = ({ onThemeChange, currentTheme }) => {
  const [downloadingPro, setDownloadingPro] = useState(false);
  const [proProgress, setProProgress] = useState(0);
  const [isProDownloaded, setIsProDownloaded] = useState(() => !!localStorage.getItem('eyes_open_pro_mode_downloaded'));

  const modes = [
    { 
      id: 'theme-standard', 
      name: 'Padrão', 
      desc: 'Visual equilibrado e oficial do sistema.', 
      icon: Layout, 
      color: 'bg-yellow-400', 
      tags: ['Oficial', 'Equilibrado'] 
    },
    { 
      id: 'theme-day', 
      name: 'Modo Dia', 
      desc: 'Fundo claro com alto contraste para leitura sob sol.', 
      icon: Sun, 
      color: 'bg-blue-600', 
      tags: ['Claro', 'Leitura'] 
    },
    { 
      id: 'theme-night', 
      name: 'Modo Noite', 
      desc: 'Escuro profundo otimizado para telas OLED e baixa luz.', 
      icon: Moon, 
      color: 'bg-indigo-900', 
      tags: ['OLED', 'Noite'] 
    },
    { 
      id: 'theme-eyes-open', 
      name: 'Eyes-Open-MZ', 
      desc: 'Identidade vibrante de Moçambique: Vermelho, Azul e Verde.', 
      icon: Sparkles, 
      color: 'bg-red-500', 
      tags: ['Exclusivo', 'Nacional'] 
    },
    { 
      id: 'theme-lite', 
      name: 'Modo LITE', 
      desc: 'Carregamento instantâneo e zero animações para internet lenta.', 
      icon: Zap, 
      color: 'bg-emerald-500', 
      tags: ['Veloz', 'Economia'] 
    },
    { 
      id: 'theme-pro', 
      name: 'Modo PRO', 
      desc: 'Experiência cinematográfica com efeitos 3D e brilho dinâmico.', 
      icon: Rocket, 
      color: 'bg-purple-600', 
      tags: ['Premium', 'Efeitos'],
      requiresDownload: true
    }
  ];

  const handleModeSelection = (modeId: string) => {
    if (modeId === 'theme-pro' && !isProDownloaded) {
      if (confirm("O Modo Pro usa efeitos avançados e precisa baixar dados extras (~2MB). Deseja continuar?")) {
        startProDownload();
      }
      return;
    }
    onThemeChange(modeId);
  };

  const startProDownload = () => {
    setDownloadingPro(true);
    setProProgress(0);
    const interval = setInterval(() => {
      setProProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloadingPro(false);
          setIsProDownloaded(true);
          localStorage.setItem('eyes_open_pro_mode_downloaded', 'true');
          onThemeChange('theme-pro');
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 400);
  };

  return (
    <div className="space-y-12 animate-fade-in pb-24">
      <header className="bg-slate-900 border border-slate-800 p-12 rounded-[4rem] relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-4">
             <Palette className="w-10 h-10 text-dynamic-accent" />
             <h2 className="text-5xl font-black tracking-tighter text-white">Estilos Globais</h2>
          </div>
          <p className="text-slate-400 font-medium max-w-xl text-lg">Mude completamente a alma visual do site com um toque. Sua escolha afeta cores, animações e performance.</p>
        </div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-dynamic-accent opacity-5 blur-[100px] pointer-events-none" />
      </header>

      {downloadingPro && (
        <div className="bg-slate-900 border border-indigo-500/30 p-8 rounded-[3rem] animate-in slide-in-from-top-4 space-y-6">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                 <h4 className="font-black text-white uppercase tracking-widest text-xs">Baixando Ativos Visuais PRO (~2MB)...</h4>
              </div>
              <span className="font-black text-indigo-400 font-mono">{Math.round(proProgress)}%</span>
           </div>
           <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${proProgress}%` }} />
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modes.map((mode) => (
          <button 
            key={mode.id}
            onClick={() => handleModeSelection(mode.id)}
            className={`flex flex-col text-left p-8 rounded-[3rem] border-2 transition-all group relative overflow-hidden ${currentTheme === mode.id ? 'bg-white/5 border-dynamic-accent shadow-dynamic-glow' : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'}`}
          >
             {currentTheme === mode.id && <div className="absolute top-6 right-6 text-dynamic-accent"><CheckCircle2 className="w-6 h-6" /></div>}
             
             <div className={`w-14 h-14 rounded-2xl ${mode.color} flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform`}>
                <mode.icon className="w-7 h-7 text-white" />
             </div>
             
             <div className="space-y-2 flex-1">
                <h3 className="text-xl font-black text-white tracking-tight">{mode.name}</h3>
                <p className="text-xs font-medium text-slate-500 leading-relaxed">{mode.desc}</p>
             </div>

             <div className="mt-6 flex flex-wrap gap-2">
                {mode.tags.map(tag => (
                   <span key={tag} className="text-[8px] font-black uppercase tracking-widest px-3 py-1 bg-white/5 rounded-full border border-white/5 text-slate-400">{tag}</span>
                ))}
             </div>

             {mode.requiresDownload && !isProDownloaded && (
               <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-400">
                  <Download className="w-3.5 h-3.5" /> Requer Download
               </div>
             )}
          </button>
        ))}
      </div>

      <div className="bg-indigo-600/10 border border-indigo-500/20 p-10 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 shadow-2xl">
         <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center shrink-0">
            <Bot className="w-10 h-10 text-white" />
         </div>
         <div className="space-y-2 text-center md:text-left">
            <h4 className="text-xl font-black text-white">Inteligência Visual MZ</h4>
            <p className="text-slate-400 font-medium">O Pay monitora sua internet em Moçambique. Se sua conexão oscilar, sugerimos o <strong>Modo LITE</strong> automaticamente para garantir que suas vozes nunca parem de ecoar.</p>
         </div>
         <div className="flex gap-4">
            <div className="px-6 py-2 bg-slate-950 rounded-full border border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Auto-Detection</div>
         </div>
      </div>
    </div>
  );
};

export default BrandingView;
