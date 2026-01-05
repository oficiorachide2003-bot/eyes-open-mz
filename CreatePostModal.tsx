
import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Mic, ImageIcon, Video, FileText, Sparkles, Play, Pause, 
  Trash2, CheckCircle2, ChevronRight, ChevronLeft, Plus, 
  Upload, Library, Loader2, AlertCircle, Trash
} from 'lucide-react';
import { GalleryItem } from '../types';

interface CreatePostModalProps {
  onClose: () => void;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ onClose }) => {
  const [tab, setTab] = useState<'create' | 'gallery'>('create');
  const [step, setStep] = useState<1 | 2>(1); 
  const [content, setContent] = useState('');
  const [uploadingFiles, setUploadingFiles] = useState<{ id: string; progress: number; file: GalleryItem }[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<GalleryItem[]>([]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishStatus, setPublishStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isPlaying, setIsPlaying] = useState<string | null>(null);

  // Simulação de Galeria Persistente (em um app real viria do backend)
  const [myGallery, setMyGallery] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('user_gallery');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('user_gallery', JSON.stringify(myGallery));
  }, [myGallery]);

  const handleFileUpload = (type: GalleryItem['type']) => {
    const id = Math.random().toString(36).substr(2, 9);
    const mockFile: GalleryItem = {
      id,
      type,
      name: `Upload_${type}_${Date.now()}.dat`,
      size: '2.4MB',
      url: type === 'image' ? `https://picsum.photos/seed/${id}/800/600` : '#',
      thumbnail: `https://picsum.photos/seed/${id}/200/200`,
      createdAt: Date.now()
    };

    setUploadingFiles(prev => [...prev, { id, progress: 0, file: mockFile }]);

    // Simulação de progresso de upload
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setUploadingFiles(prev => prev.filter(f => f.id !== id));
        setMyGallery(prev => [mockFile, ...prev]);
        setSelectedFiles(prev => [...prev, mockFile]);
      }
      setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, progress } : f));
    }, 400);
  };

  const removeSelectedFile = (id: string) => {
    if (confirm("Deseja realmente remover este arquivo da publicação?")) {
      setSelectedFiles(prev => prev.filter(f => f.id !== id));
    }
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    // Simula processamento IA
    setTimeout(() => {
      setIsPublishing(false);
      setPublishStatus('success');
      setTimeout(onClose, 1500);
    }, 2000);
  };

  const renderFilePreview = (file: GalleryItem) => {
    return (
      <div key={file.id} className="relative group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 p-3 flex items-center gap-4">
        {file.type === 'image' ? (
          <img src={file.url} className="w-16 h-16 rounded-xl object-cover" alt="Preview" />
        ) : (
          <div className="w-16 h-16 bg-slate-700 rounded-xl flex items-center justify-center">
            {file.type === 'video' ? <Video className="w-6 h-6 text-red-400" /> : <Mic className="w-6 h-6 text-yellow-400" />}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold truncate">{file.name}</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">{file.type} • {file.size}</p>
          
          {file.type === 'audio' && (
            <div className="mt-2 flex items-center gap-2 bg-slate-900/50 p-1.5 rounded-lg border border-slate-700/50 w-fit">
              <button onClick={() => setIsPlaying(isPlaying === file.id ? null : file.id)} className="text-indigo-400">
                {isPlaying === file.id ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
              </button>
              <div className="w-20 h-1 bg-slate-700 rounded-full overflow-hidden">
                <div className={`h-full bg-indigo-500 transition-all duration-300 ${isPlaying === file.id ? 'w-full' : 'w-0'}`} />
              </div>
            </div>
          )}
        </div>
        <button onClick={() => removeSelectedFile(file.id)} className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in duration-300">
        
        {/* Header Profissional com Tabs */}
        <div className="px-8 py-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/20">
          <div className="flex gap-6">
            <button 
              onClick={() => setTab('create')}
              className={`flex items-center gap-2 font-black text-lg transition-all ${tab === 'create' ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <Plus className={`w-5 h-5 ${tab === 'create' ? 'text-yellow-400' : ''}`} />
              Novo Post
            </button>
            <button 
              onClick={() => setTab('gallery')}
              className={`flex items-center gap-2 font-black text-lg transition-all ${tab === 'gallery' ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <Library className={`w-5 h-5 ${tab === 'gallery' ? 'text-indigo-400' : ''}`} />
              Minha Galeria
            </button>
          </div>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-white bg-slate-800/50 rounded-full transition-colors"><X className="w-6 h-6" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {tab === 'create' ? (
            <div className="space-y-8">
              {step === 1 ? (
                <>
                  {/* Seletor de Mídia */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { id: 'image', label: 'Foto', icon: ImageIcon, color: 'text-blue-400 bg-blue-400/10' },
                      { id: 'video', label: 'Vídeo', icon: Video, color: 'text-red-400 bg-red-400/10' },
                      { id: 'audio', label: 'Áudio', icon: Mic, color: 'text-yellow-400 bg-yellow-400/10' },
                      { id: 'text', label: 'Texto', icon: FileText, color: 'text-slate-400 bg-slate-800/50' },
                    ].map((btn) => (
                      <button 
                        key={btn.id}
                        onClick={() => btn.id !== 'text' ? handleFileUpload(btn.id as any) : null}
                        className={`flex flex-col items-center justify-center p-6 rounded-[2rem] border border-slate-800 hover:border-indigo-500 transition-all gap-3 group ${btn.color}`}
                      >
                        <btn.icon className="w-8 h-8 group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-widest">{btn.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Uploading Queue */}
                  {uploadingFiles.length > 0 && (
                    <div className="space-y-3">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Carregando Arquivos...</p>
                      {uploadingFiles.map(u => (
                        <div key={u.id} className="bg-slate-800/40 p-4 rounded-2xl border border-slate-800">
                          <div className="flex justify-between text-xs mb-2">
                            <span className="font-bold truncate max-w-[200px]">{u.file.name}</span>
                            <span className="font-mono text-indigo-400">{Math.round(u.progress)}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${u.progress}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Selected Preview Area */}
                  {selectedFiles.length > 0 && (
                    <div className="space-y-4">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Itens para Publicação</p>
                      <div className="grid grid-cols-1 gap-3">
                        {selectedFiles.map(renderFilePreview)}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="space-y-6">
                  <div className="relative">
                    <textarea 
                      placeholder="Sobre o que você está pensando? Escreva uma legenda ou deixe que a IA analise sua mídia..."
                      className="w-full bg-slate-800/50 border border-slate-800 rounded-[2.5rem] p-8 text-lg min-h-[250px] focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all resize-none"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                    />
                    <div className="absolute bottom-6 right-6 flex gap-2">
                       <button className="p-3 bg-slate-900 rounded-2xl text-slate-500 hover:text-yellow-400 transition-colors"><Sparkles className="w-5 h-5" /></button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {myGallery.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {myGallery.map(item => (
                    <div 
                      key={item.id} 
                      onClick={() => !selectedFiles.find(f => f.id === item.id) && setSelectedFiles([...selectedFiles, item])}
                      className={`relative aspect-square rounded-[2rem] overflow-hidden border-2 cursor-pointer transition-all ${selectedFiles.find(f => f.id === item.id) ? 'border-indigo-500 ring-4 ring-indigo-500/20' : 'border-slate-800 hover:border-slate-700'}`}
                    >
                      {item.type === 'image' ? (
                        <img src={item.url} className="w-full h-full object-cover" alt="" />
                      ) : (
                        <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                          {item.type === 'video' ? <Video className="w-10 h-10 text-red-500/40" /> : <Mic className="w-10 h-10 text-yellow-500/40" />}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity p-4 flex items-end">
                        <p className="text-[8px] font-black text-white uppercase truncate">{item.name}</p>
                      </div>
                      {selectedFiles.find(f => f.id === item.id) && (
                        <div className="absolute top-3 right-3 bg-indigo-500 rounded-full p-1 text-white"><CheckCircle2 className="w-4 h-4" /></div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-slate-950/30 rounded-[3rem] border border-dashed border-slate-800">
                  <Upload className="w-12 h-12 text-slate-800 mx-auto mb-4" />
                  <p className="text-slate-500 font-bold">Sua galeria está vazia.</p>
                  <p className="text-xs text-slate-600 mt-2">Carregue arquivos na aba de criação para salvá-los aqui.</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Dinâmico de Estados */}
        <div className="p-8 bg-slate-950/50 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {publishStatus === 'success' ? (
              <span className="flex items-center gap-2 text-emerald-400 font-black text-sm uppercase tracking-widest animate-in fade-in">
                <CheckCircle2 className="w-5 h-5" /> Sucesso!
              </span>
            ) : publishStatus === 'error' ? (
              <span className="flex items-center gap-2 text-red-400 font-black text-sm uppercase tracking-widest">
                <AlertCircle className="w-5 h-5" /> Erro ao Publicar
              </span>
            ) : null}
          </div>

          <div className="flex gap-4">
            {step === 2 && tab === 'create' && (
              <button onClick={() => setStep(1)} className="flex items-center gap-2 px-6 py-3 text-slate-400 font-bold hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" /> Voltar
              </button>
            )}
            
            <button onClick={onClose} className="px-6 py-3 text-slate-400 font-bold">Cancelar</button>
            
            {tab === 'create' && (
              step === 1 ? (
                <button 
                  disabled={selectedFiles.length === 0 && !content.trim()}
                  onClick={() => setStep(2)}
                  className="flex items-center gap-2 px-8 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-indigo-600/20"
                >
                  Continuar <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button 
                  onClick={handlePublish}
                  disabled={isPublishing}
                  className="flex items-center gap-2 px-10 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-emerald-600/20"
                >
                  {isPublishing ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Publicar'}
                </button>
              )
            )}
            
            {tab === 'gallery' && (
              <button 
                onClick={() => setTab('create')}
                className="flex items-center gap-2 px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all"
              >
                Usar Selecionados
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;
