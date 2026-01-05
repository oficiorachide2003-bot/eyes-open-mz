import React, { useState, useEffect } from 'react';
import { 
  Home, Compass, Bell, Mail, User, Plus, Bot, LogOut, Users, Palette, Menu, X, Sparkles, Key
} from 'lucide-react';
import HomeView from './views/HomeView';
import ExploreView from './views/ExploreView';
import NotificationsView from './views/NotificationsView';
import MessagesView from './views/MessagesView';
import ProfileView from './views/ProfileView';
import BrandingView from './views/BrandingView';
import StatsView from './views/StatsView';
import AdminView from './views/AdminView';
import PostDetailView from './views/PostDetailView';
import AudioDetailView from './views/AudioDetailView';
import CreatePostView from './views/CreatePostView';
import SearchView from './views/SearchView';
import AuthView from './views/AuthView';
import Logo from './components/Logo';
import PayAssistant from './components/PayAssistant';
import { Post, User as UserType } from './types';

/**
 * Interface definition for the host-provided AI Studio environment.
 */
interface AIStudio {
  hasSelectedApiKey(): Promise<boolean>;
  openSelectKey(): Promise<void>;
}

// Tipagem global segura conforme exigido pelo ambiente do AI Studio
declare global {
  interface Window {
    process: { env: { API_KEY: string } };
    /**
     * Augmented Window interface to include aistudio property.
     * Uses 'readonly' to match identical modifiers across potential multiple declarations.
     */
    readonly aistudio: AIStudio;
  }
}

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => !!localStorage.getItem('eyes_open_session'));
  const [hasSeenWelcomeModal, setHasSeenWelcomeModal] = useState<boolean>(() => !!localStorage.getItem('eyes_open_welcome_modal_seen'));
  const [currentUser, setCurrentUser] = useState<UserType | null>(() => {
    const session = localStorage.getItem('eyes_open_session');
    return session ? JSON.parse(session) : null;
  });

  const [activeTab, setActiveTab] = useState('home');
  const [isPayOpen, setIsPayOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<string>(() => localStorage.getItem('user_visual_mode') || 'theme-standard');
  
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [selectedAudio, setSelectedAudio] = useState<Post | null>(null);

  useEffect(() => {
    document.body.className = `antialiased overflow-x-hidden ${currentTheme}`;
    localStorage.setItem('user_visual_mode', currentTheme);
  }, [currentTheme]);

  // Função para garantir que a chave da API foi selecionada via AI Studio
  const ensureApiKey = async () => {
    if (window.aistudio) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await window.aistudio.openSelectKey();
        // Assume que a seleção foi bem-sucedida para mitigar condições de corrida
        return true;
      }
      return true;
    }
    return false;
  };

  const handleLogin = (user: UserType) => {
    localStorage.setItem('eyes_open_session', JSON.stringify(user));
    setCurrentUser(user);
    setIsAuthenticated(true);
    setHasSeenWelcomeModal(true);
    ensureApiKey();
    setIsPayOpen(true);
  };

  const handleLogout = () => {
    if (confirm("Deseja realmente sair do Eyes Open MZ?")) {
      localStorage.removeItem('eyes_open_session');
      setCurrentUser(null);
      setIsAuthenticated(false);
      setActiveTab('home');
      setHasSeenWelcomeModal(false);
    }
  };

  const handlePayToggle = async () => {
    const ready = await ensureApiKey();
    if (ready) setIsPayOpen(true);
  };

  if (!isAuthenticated) return <AuthView onLogin={handleLogin} initialMode="welcome" />;

  const renderContent = () => {
    if (activeTab === 'create-post') return <CreatePostView onBack={() => setActiveTab('home')} />;
    if (activeTab === 'search') return <SearchView onProfileClick={(id) => { setSelectedProfileId(id); setActiveTab('profile'); }} />;
    if (activeTab === 'audio-detail' && (selectedAudio || selectedPost)) return <AudioDetailView post={(selectedAudio || selectedPost)!} onBack={() => setActiveTab('home')} onProfileClick={(id) => { setSelectedProfileId(id); setActiveTab('profile'); }} />;
    if (activeTab === 'post-detail' && selectedPost) return <PostDetailView post={selectedPost} onBack={() => setActiveTab('home')} onProfileClick={(id) => { setSelectedProfileId(id); setActiveTab('profile'); }} />;
    
    switch (activeTab) {
      case 'home': return <HomeView onProfileClick={(id) => { setSelectedProfileId(id); setActiveTab('profile'); }} onPostDetailClick={(p) => { setSelectedPost(p); setActiveTab('post-detail'); }} onAudioDetailClick={(p) => { setSelectedAudio(p); setActiveTab('audio-detail'); }} onShareClick={() => {}} />;
      case 'explore': return <ExploreView />;
      case 'notifications': return <NotificationsView />;
      case 'messages': return <MessagesView />;
      case 'profile': return <ProfileView userId={selectedProfileId || 'me'} onPostDetailClick={(p) => { setSelectedPost(p); setActiveTab('post-detail'); }} onAudioDetailClick={(p) => { setSelectedAudio(p); setActiveTab('audio-detail'); }} onBack={() => { setActiveTab('home'); setSelectedProfileId(null); }} />;
      case 'branding': return <BrandingView onThemeChange={setCurrentTheme} currentTheme={currentTheme} />;
      case 'stats': return <StatsView />;
      case 'admin': return <AdminView />;
      default: return <HomeView onProfileClick={(id) => { setSelectedProfileId(id); setActiveTab('profile'); }} onPostDetailClick={(p) => { setSelectedPost(p); setActiveTab('post-detail'); }} onAudioDetailClick={(p) => { setSelectedAudio(p); setActiveTab('audio-detail'); }} onShareClick={() => {}} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-transparent overflow-hidden">
      {isMobileOpen && <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[65] lg:hidden animate-in fade-in" onClick={() => setIsMobileOpen(false)} />}

      <aside className={`fixed inset-y-0 left-0 z-[70] bg-slate-900 border-r border-slate-800 transition-all duration-500 lg:translate-x-0 ${isMobileOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0'} ${isPinned || isExpanded ? 'w-72' : 'lg:w-24'}`}
        onMouseEnter={() => !isPinned && setIsExpanded(true)}
        onMouseLeave={() => !isPinned && setIsExpanded(false)}
      >
        <div className="flex flex-col h-full">
          <div className="p-8 flex items-center justify-between">
            <Logo showText={isPinned || isExpanded || isMobileOpen} size="sm" onClick={() => setActiveTab('home')} />
          </div>
          <nav className="flex-1 px-4 space-y-2 overflow-y-auto no-scrollbar">
            {[
              { id: 'home', name: 'Feed Real', icon: Home },
              { id: 'search', name: 'Observadores', icon: Users },
              { id: 'explore', name: 'Explorar', icon: Compass },
              { id: 'notifications', name: 'Alertas', icon: Bell },
              { id: 'messages', name: 'Vozes', icon: Mail },
              { id: 'profile', name: 'Meu Perfil', icon: User },
              { id: 'branding', name: 'Estilos', icon: Palette },
            ].map((item) => (
              <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-5 px-5 py-4 rounded-2xl transition-all ${activeTab === item.id ? 'bg-white/5 text-dynamic-accent border border-white/10' : 'text-slate-500 hover:text-slate-300'}`}>
                <item.icon className="w-6 h-6 shrink-0" />
                {(isPinned || isExpanded || isMobileOpen) && <span className="font-black uppercase tracking-widest text-[10px]">{item.name}</span>}
              </button>
            ))}
          </nav>
          
          <div className="p-4 border-t border-slate-800 space-y-2">
             <button onClick={() => window.aistudio.openSelectKey()} className="w-full flex items-center gap-5 px-5 py-4 rounded-2xl text-slate-500 hover:bg-white/5 transition-all group">
                <Key className="w-6 h-6 group-hover:scale-110 transition-transform" />
                {(isPinned || isExpanded || isMobileOpen) && <span className="font-black uppercase tracking-widest text-[10px]">Configurar IA</span>}
             </button>
             <button onClick={handleLogout} className="w-full flex items-center gap-5 px-5 py-4 rounded-2xl text-rose-500 hover:bg-rose-500/10 transition-all">
                <LogOut className="w-6 h-6" />
                {(isPinned || isExpanded || isMobileOpen) && <span className="font-black uppercase tracking-widest text-[10px]">Sair</span>}
             </button>
          </div>
        </div>
      </aside>

      <div className={`flex-1 flex flex-col h-screen overflow-hidden transition-all duration-500 ${isPinned ? 'lg:ml-72' : 'lg:ml-24'}`}>
        <header className="h-20 bg-transparent backdrop-blur-2xl border-b border-slate-800 px-10 flex items-center justify-between z-40">
           <button onClick={() => setIsMobileOpen(true)} className="lg:hidden p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400"><Menu className="w-5 h-5" /></button>
           <div className="flex items-center gap-4">
              <button onClick={() => setActiveTab('create-post')} className="flex items-center gap-3 px-6 py-3 bg-dynamic-accent text-slate-950 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-dynamic-glow hover:scale-105 transition-all">
                <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Nova Voz</span>
              </button>
              <button onClick={handlePayToggle} className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-dynamic-accent transition-all">
                <Bot className="w-5 h-5" />
              </button>
           </div>
        </header>
        <main className="flex-1 overflow-y-auto no-scrollbar">{renderContent()}</main>
      </div>

      <PayAssistant settings={{isEnabled: true, isVoiceActive: false, voiceName: 'Zephyr', speed: 1, monitoringLevel: 'medium', isUltraLite: false}} onUpdateSettings={() => {}} isOpen={isPayOpen} onClose={() => setIsPayOpen(false)} />
    </div>
  );
};

export default App;