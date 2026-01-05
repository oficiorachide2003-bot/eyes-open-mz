
import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Mic, ImageIcon, Video, Upload, Loader2, Play, Pause, 
  Music, Sparkles, Mic2, Scissors, Volume2, Check, ArrowRight,
  RotateCcw, Trash2, SlidersHorizontal, Type, Layout, AlignLeft, 
  AlignCenter, AlignRight, AlignJustify, Maximize, Crop, Sun, 
  Contrast, Droplets, RefreshCw, FileText
} from 'lucide-react';
import { Post, ContentType } from '../types';

interface CreatePostViewProps {
  onBack: () => void;
}

const CreatePostView: React.FC<CreatePostViewProps> = ({ onBack }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1); // 1: Select, 2: Upload, 3: Editor, 4: Meta
  const [selectedType, setSelectedType] = useState<ContentType | null>(null);
  
  // Media State
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // Editor Configs (Shared)
  const [brightness, setBrightness] = useState(1);
  const [contrast, setContrast] = useState(1);
  const [saturation, setSaturation] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [aspectRatio, setAspectRatio] = useState('original');
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  // Text Specific Configs
  const [textTitle, setTextTitle] = useState('');
  const [textBody, setTextBody] = useState('');
  const [fontFamily, setFontFamily] = useState('Inter');
  const [textColor, setTextColor] = useState('#ffffff');
  const [bgColor, setBgColor] = useState('#0f172a');
  const [fontSize, setFontSize] = useState(24);
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right' | 'justify'>('center');

  // Metadata final
  const [finalCaption, setFinalCaption] = useState('');
  const [audioCaptionUrl, setAudioCaptionUrl] = useState<string | null>(null);
  const [isRecordingCaption, setIsRecordingCaption] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  // Fonts
  const fonts = [
    { name: 'Inter', family: 'Inter, sans-serif' },
    { name: 'Trade Winds', family: "'Trade Winds', cursive" },
    { name: 'Molle', family: "'Molle', cursive" },
    { name: 'Orbitron', family: "'Orbitron', sans-serif" },
    { name: 'Piedra', family: "'Piedra', serif" },
    { name: 'Permanent Marker', family: "'Permanent Marker', cursive" },
    { name: 'Beefcakes', family: "'Rubik Mono One', sans-serif" },
    { name: 'Orbitron Bold', family: "'Orbitron', sans-serif" }
  ];

  const colors = [
    '#ffffff', '#000000', '#fde047', '#ef4444', '#3b82f6', 
    '#10b981', '#8b5cf6', '#f97316', '#ec4899', '#64748b',
    '#1e293b', '#475569', '#fbbf24', '#f87171', '#60a5fa',
    '#34d399', '#a78bfa', '#fb923c', '#f472b6', '#94a3b8'
  ];

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.style.filter = `brightness(${brightness}) contrast(${contrast}) saturate(${saturation})`;
      videoRef.current.style.transform = `rotate(${rotation}deg)`;
    }
  }, [brightness, contrast, saturation, rotation]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setMediaUrl(url);
      setStep(3);
    }
  };

  const startCaptionRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        setAudioCaptionUrl(URL.createObjectURL(blob));
      };
      recorder.start();
      setIsRecordingCaption(true);
    } catch (err) { alert("Mic bloqueado"); }
  };

  const stopCaptionRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecordingCaption(false);
  };

  const handlePublish = () => {
    const newPost: Post = {
      id: Date.now().toString(),
      authorId: 'u0',
      author: {
        id: 'u0', username: 'me', displayName: 'Alex (Você)',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
        isVerified: true, bio: '', stats: { followers: 0, following: 0, posts: 0, views: 0, plays: 0 },
        connectionStatus: 'none', friendStatus: 'none'
      },
      type: selectedType!,
      content: selectedType === 'text' ? textBody : (finalCaption || ''),
      caption: selectedType === 'text' ? textTitle : (finalCaption || ''),
      mediaUrl: mediaUrl || '',
      timestamp: 'Agora',
      likes: 0, reposts: 0, commentsCount: 0, viewsCount: 0, playsCount: 0,
      tags: [], privacy: 'public', allowComments: true,
      visualMetadata: { brightness, contrast, saturation, rotation, aspectRatio, isMuted, volume },
      textMetadata: selectedType === 'text' ? {
        fontFamily, fontSize, color: textColor, backgroundColor: bgColor, alignment: textAlign,
        fontWeight: 'bold', padding: 40, lineHeight: 1.5
      } : undefined,
      audioCaptionUrl: audioCaptionUrl || undefined
    };

    const saved = JSON.parse(localStorage.getItem('user_posts') || '[]');
    localStorage.setItem('user_posts', JSON.stringify([newPost, ...saved]));
    onBack();
  };

  const renderVideoEditor = () => (
    <div className="w-full flex flex-col lg:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <div className={`relative bg-black rounded-[3rem] overflow-hidden aspect-video shadow-2xl border border-slate-800 ${aspectRatio === '1:1' ? 'aspect-square max-w-md mx-auto' : ''}`}>
           <video 
             ref={videoRef}
             src={mediaUrl!} 
             className="w-full h-full object-contain"
             onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
             onLoadedMetadata={(e) => setVideoDuration(e.currentTarget.duration)}
             muted={isMuted}
           />
           <button 
             onClick={() => {
               if (videoRef.current?.paused) { videoRef.current.play(); setIsPlaying(true); }
               else { videoRef.current?.pause(); setIsPlaying(false); }
             }}
             className="absolute inset-0 m-auto w-20 h-20 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity"
           >
             {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current translate-x-1" />}
           </button>
        </div>
        
        <div className="bg-slate-900 p-6 rounded-[2.5rem] border border-slate-800 space-y-4">
           <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500 tracking-widest">
              <span>Timeline Scrubber</span>
              <span>{Math.round(currentTime)}s / {Math.round(videoDuration)}s</span>
           </div>
           <input 
             type="range" min="0" max={videoDuration} step="0.1" value={currentTime} 
             onChange={(e) => {
               const val = parseFloat(e.target.value);
               setCurrentTime(val);
               if (videoRef.current) videoRef.current.currentTime = val;
             }}
             className="w-full accent-yellow-400"
           />
        </div>
      </div>

      <div className="w-full lg:w-80 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-6 space-y-6">
           <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest flex items-center gap-2"><SlidersHorizontal className="w-4 h-4" /> Ajustes de Vídeo</h4>
           
           <div className="space-y-4">
              <label className="flex items-center justify-between text-[10px] font-bold text-slate-400">BRILHO <Sun className="w-3 h-3"/></label>
              <input type="range" min="0.5" max="1.5" step="0.05" value={brightness} onChange={(e) => setBrightness(parseFloat(e.target.value))} className="w-full accent-indigo-500" />
              
              <label className="flex items-center justify-between text-[10px] font-bold text-slate-400">CONTRASTE <Contrast className="w-3 h-3"/></label>
              <input type="range" min="0.5" max="1.5" step="0.05" value={contrast} onChange={(e) => setContrast(parseFloat(e.target.value))} className="w-full accent-indigo-500" />
              
              <label className="flex items-center justify-between text-[10px] font-bold text-slate-400">SATURAÇÃO <Droplets className="w-3 h-3"/></label>
              <input type="range" min="0" max="2" step="0.1" value={saturation} onChange={(e) => setSaturation(parseFloat(e.target.value))} className="w-full accent-indigo-500" />
           </div>

           <div className="pt-4 border-t border-slate-800 space-y-4">
              <h5 className="text-[10px] font-black text-slate-600 uppercase">Proporção</h5>
              <div className="grid grid-cols-2 gap-2">
                 {['original', '1:1', '16:9', '9:16'].map(r => (
                   <button key={r} onClick={() => setAspectRatio(r)} className={`py-2 text-[10px] font-bold rounded-xl border transition-all ${aspectRatio === r ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-slate-800 text-slate-500'}`}>{r}</button>
                 ))}
              </div>
           </div>

           <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[10px] font-black text-slate-600 uppercase">Som Original</span>
              <button onClick={() => setIsMuted(!isMuted)} className={`w-12 h-6 rounded-full transition-all flex items-center px-1 ${!isMuted ? 'bg-emerald-500 justify-end' : 'bg-slate-700 justify-start'}`}>
                 <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );

  const renderPhotoEditor = () => (
    <div className="w-full flex flex-col lg:flex-row gap-8">
      <div className="flex-1">
         <div className={`relative bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl border border-slate-800 ${aspectRatio === '1:1' ? 'aspect-square max-w-md mx-auto' : 'aspect-video'}`}>
            <img 
              src={mediaUrl!} 
              className="w-full h-full object-cover" 
              style={{ filter: `brightness(${brightness}) contrast(${contrast}) saturate(${saturation})`, transform: `rotate(${rotation}deg)` }}
              alt=""
            />
         </div>
      </div>

      <div className="w-full lg:w-80 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-6 space-y-6">
           <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest">Ajustes de Foto</h4>
           <div className="space-y-4">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Brilho</label>
              <input type="range" min="0.5" max="1.5" step="0.05" value={brightness} onChange={(e) => setBrightness(parseFloat(e.target.value))} className="w-full accent-yellow-400" />
              <label className="text-[10px] font-bold text-slate-400 uppercase">Saturação</label>
              <input type="range" min="0" max="2" step="0.1" value={saturation} onChange={(e) => setSaturation(parseFloat(e.target.value))} className="w-full accent-yellow-400" />
              <label className="text-[10px] font-bold text-slate-400 uppercase">Rotação</label>
              <div className="flex items-center gap-4">
                <input type="range" min="-180" max="180" step="90" value={rotation} onChange={(e) => setRotation(parseFloat(e.target.value))} className="flex-1 accent-yellow-400" />
                <button onClick={() => setRotation(r => r + 90)} className="p-2 bg-slate-800 rounded-lg"><RefreshCw className="w-4 h-4" /></button>
              </div>
           </div>
           
           <div className="pt-4 border-t border-slate-800">
              <h5 className="text-[10px] font-black text-slate-600 uppercase mb-4">Enquadramento</h5>
              <div className="grid grid-cols-2 gap-2">
                 {['original', '1:1', '4:5', '16:9'].map(r => (
                   <button key={r} onClick={() => setAspectRatio(r)} className={`py-2 text-[10px] font-bold rounded-xl border transition-all ${aspectRatio === r ? 'bg-yellow-400 border-yellow-500 text-slate-950' : 'border-slate-800 text-slate-500'}`}>{r}</button>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );

  const renderTextEditor = () => (
    <div className="w-full flex flex-col lg:flex-row gap-8">
      <div className="flex-1">
         <div 
           className="w-full aspect-video rounded-[3rem] p-12 shadow-2xl border border-slate-800 flex flex-col justify-center transition-all overflow-hidden"
           style={{ backgroundColor: bgColor, color: textColor, fontFamily: fonts.find(f => f.name === fontFamily)?.family, textAlign }}
         >
            {textTitle && <h1 className="text-4xl font-black mb-4 tracking-tighter" style={{ fontSize: fontSize * 1.5 }}>{textTitle}</h1>}
            <p className="font-bold leading-relaxed whitespace-pre-wrap" style={{ fontSize }}>{textBody || 'Comece a digitar sua Voz...'}</p>
         </div>
      </div>

      <div className="w-full lg:w-96 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 space-y-8 overflow-y-auto max-h-[600px] custom-scrollbar">
           <div className="space-y-4">
              <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest">Tipografia</h4>
              <div className="grid grid-cols-2 gap-2">
                 {fonts.map(f => (
                   <button key={f.name} onClick={() => setFontFamily(f.name)} className={`px-2 py-3 rounded-xl border text-[10px] font-bold transition-all truncate ${fontFamily === f.name ? 'border-indigo-500 bg-indigo-500/10 text-white' : 'border-slate-800 text-slate-500'}`} style={{ fontFamily: f.family }}>
                      {f.name}
                   </button>
                 ))}
              </div>
           </div>

           <div className="space-y-4">
              <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest">Alinhamento</h4>
              <div className="flex gap-2">
                 {[
                   { id: 'left', icon: AlignLeft },
                   { id: 'center', icon: AlignCenter },
                   { id: 'right', icon: AlignRight },
                   { id: 'justify', icon: AlignJustify }
                 ].map(a => (
                   <button key={a.id} onClick={() => setTextAlign(a.id as any)} className={`flex-1 py-3 rounded-xl border flex justify-center transition-all ${textAlign === a.id ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-slate-800 text-slate-500'}`}><a.icon className="w-4 h-4" /></button>
                 ))}
              </div>
           </div>

           <div className="space-y-4">
              <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest">Cores</h4>
              <div className="space-y-3">
                 <p className="text-[10px] text-slate-600 font-bold uppercase">Letra</p>
                 <div className="grid grid-cols-10 gap-1">
                   {colors.map(c => <button key={c} onClick={() => setTextColor(c)} className={`w-6 h-6 rounded-full border border-white/10 ${textColor === c ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-900' : ''}`} style={{ backgroundColor: c }} />)}
                 </div>
                 <p className="text-[10px] text-slate-600 font-bold uppercase">Fundo</p>
                 <div className="grid grid-cols-10 gap-1">
                   {colors.map(c => <button key={c} onClick={() => setBgColor(c)} className={`w-6 h-6 rounded-full border border-white/10 ${bgColor === c ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-900' : ''}`} style={{ backgroundColor: c }} />)}
                 </div>
              </div>
           </div>

           <div className="space-y-4">
              <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest">Tamanho ({fontSize}px)</h4>
              <input type="range" min="14" max="80" value={fontSize} onChange={(e) => setFontSize(parseInt(e.target.value))} className="w-full accent-indigo-500" />
           </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[150] bg-slate-950 flex flex-col animate-in slide-in-from-right duration-500">
      <header className="px-8 py-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50 backdrop-blur-xl">
        <button onClick={onBack} className="px-5 py-2.5 bg-slate-800 rounded-2xl text-slate-400 font-black text-[10px] uppercase hover:text-white transition-all">Cancelar</button>
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-black text-white">Criar Vox</h2>
          <div className="flex gap-1 mt-1">
             {[1,2,3,4].map(s => <div key={s} className={`w-6 h-1 rounded-full ${step >= s ? (selectedType === 'text' ? 'bg-indigo-400' : 'bg-yellow-400') : 'bg-slate-800'}`} />)}
          </div>
        </div>
        <div className="w-20"></div>
      </header>

      <main className="flex-1 overflow-y-auto p-8 flex flex-col items-center custom-scrollbar">
        {step === 1 && (
          <div className="grid grid-cols-2 gap-6 w-full max-w-2xl mt-10">
            {[
              { id: 'image', label: 'Foto Limpa', icon: ImageIcon, color: 'text-blue-400' },
              { id: 'video', label: 'Vídeo Real', icon: Video, color: 'text-red-400' },
              { id: 'text', label: 'Texto Design', icon: Type, color: 'text-indigo-400' },
              { id: 'audio', label: 'Áudio Studio', icon: Music, color: 'text-yellow-400' },
            ].map(t => (
              <button key={t.id} onClick={() => { setSelectedType(t.id as any); setStep(t.id === 'text' ? 3 : 2); }} className={`p-12 rounded-[3rem] border-2 border-slate-800 hover:border-indigo-500 transition-all flex flex-col items-center gap-6 bg-slate-900/40 group ${t.color}`}>
                <t.icon className="w-16 h-16 group-hover:scale-110 transition-transform" />
                <span className="font-black uppercase text-xs tracking-[0.2em]">{t.label}</span>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="w-full max-w-xl flex flex-col items-center gap-8 mt-10">
             <div 
               onClick={() => fileInputRef.current?.click()}
               className="w-full aspect-square border-4 border-dashed border-slate-800 rounded-[4rem] flex flex-col items-center justify-center gap-6 cursor-pointer hover:border-indigo-500 transition-all group bg-slate-900/20"
             >
                <Upload className="w-20 h-20 text-slate-700 group-hover:text-indigo-400" />
                <p className="font-black uppercase text-slate-500 tracking-widest text-center">Clique para Upload</p>
                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} accept={selectedType === 'video' ? 'video/*' : 'image/*'} />
             </div>
             <button onClick={() => setStep(1)} className="text-slate-500 font-bold hover:text-white uppercase text-[10px] tracking-widest underline">Voltar</button>
          </div>
        )}

        {step === 3 && (
          <div className="w-full max-w-6xl space-y-10">
             {selectedType === 'video' && renderVideoEditor()}
             {selectedType === 'image' && renderPhotoEditor()}
             {selectedType === 'text' && (
                <div className="space-y-6">
                   <div className="w-full max-w-4xl mx-auto space-y-4">
                      <input 
                        type="text" placeholder="Título Impactante..." value={textTitle} onChange={e => setTextTitle(e.target.value)}
                        className="w-full bg-transparent border-none text-5xl font-black text-white tracking-tighter outline-none placeholder:opacity-20"
                      />
                      <textarea 
                        placeholder="Sua mensagem principal..." value={textBody} onChange={e => setTextBody(e.target.value)}
                        className="w-full bg-slate-900/30 p-8 rounded-[2rem] border border-slate-800 text-xl font-bold min-h-[200px] outline-none"
                      />
                   </div>
                   {renderTextEditor()}
                </div>
             )}
             
             <div className="flex justify-end gap-4 mt-8">
                <button onClick={() => setStep(selectedType === 'text' ? 1 : 2)} className="px-8 py-4 bg-slate-800 text-slate-400 rounded-2xl font-black uppercase text-xs">Voltar</button>
                <button onClick={() => setStep(4)} className="px-12 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase text-xs shadow-xl shadow-indigo-600/20">Configurar Publicação <ArrowRight className="w-4 h-4 ml-2 inline" /></button>
             </div>
          </div>
        )}

        {step === 4 && (
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
             <div className="bg-slate-900 border border-slate-800 rounded-[3rem] p-10 space-y-6">
                <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest">Preview da Publicação</h4>
                <div className="bg-slate-950 rounded-[2.5rem] border border-slate-800 overflow-hidden shadow-inner p-4">
                   {selectedType === 'text' ? (
                      <div className="w-full aspect-video rounded-3xl flex flex-col justify-center p-6" style={{ backgroundColor: bgColor, color: textColor, fontFamily: fonts.find(f => f.name === fontFamily)?.family, textAlign }}>
                        <p className="font-bold truncate" style={{ fontSize: fontSize * 0.8 }}>{textTitle || 'Sem Título'}</p>
                        <p className="line-clamp-3 text-sm opacity-80" style={{ fontSize: fontSize * 0.4 }}>{textBody}</p>
                      </div>
                   ) : (
                      <img src={mediaUrl!} className="w-full aspect-video object-cover rounded-3xl" style={{ filter: `brightness(${brightness}) contrast(${contrast}) saturate(${saturation})` }} alt="" />
                   )}
                </div>
                
                {/* Legenda Sonora */}
                <div className="pt-6 border-t border-slate-800">
                   <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-4">Legenda em Áudio (Opcional)</p>
                   {audioCaptionUrl ? (
                      <div className="flex items-center gap-4 bg-indigo-600/10 p-4 rounded-2xl border border-indigo-500/20">
                         <button className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center"><Play className="w-4 h-4 fill-current" /></button>
                         <span className="text-xs font-bold text-indigo-400">Voz Anexada</span>
                         <button onClick={() => setAudioCaptionUrl(null)} className="ml-auto p-2 text-rose-400"><Trash2 className="w-4 h-4" /></button>
                      </div>
                   ) : (
                      <button 
                        onMouseDown={startCaptionRecording} onMouseUp={stopCaptionRecording}
                        className={`w-full py-4 rounded-2xl border-2 border-dashed flex items-center justify-center gap-3 transition-all ${isRecordingCaption ? 'bg-rose-500/20 border-rose-500 text-rose-500 animate-pulse' : 'bg-slate-950 border-slate-800 text-slate-600 hover:text-white'}`}
                      >
                         <Mic className="w-5 h-5" /> {isRecordingCaption ? 'Gravando...' : 'Segure para gravar Voz'}
                      </button>
                   )}
                </div>
             </div>

             <div className="space-y-6">
                <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 space-y-6">
                   <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                     <FileText className="w-4 h-4" /> Legenda Escrita
                   </h4>
                   <textarea 
                    value={finalCaption}
                    onChange={(e) => setFinalCaption(e.target.value)}
                    placeholder="Adicione uma legenda escrita para descrever sua mídia..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-6 text-sm font-medium focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all resize-none h-32"
                   />
                   
                   <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest mt-6">Privacidade</h4>
                   <div className="grid grid-cols-2 gap-3">
                      {['Público', 'Seguidores', 'Amigos', 'Privado'].map(p => (
                        <button key={p} className="py-3 bg-slate-800 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-700 hover:border-indigo-500 transition-all">🔒 {p}</button>
                      ))}
                   </div>
                   <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-slate-800">
                      <span className="text-xs font-black uppercase tracking-widest text-slate-400">Ativar Comentários</span>
                      <button className="w-12 h-6 bg-emerald-500 rounded-full flex items-center justify-end px-1"><div className="w-4 h-4 bg-white rounded-full" /></button>
                   </div>
                </div>

                <button onClick={handlePublish} className="w-full py-6 bg-yellow-400 text-slate-950 rounded-[2.5rem] font-black uppercase text-sm tracking-[0.2em] shadow-2xl hover:bg-yellow-300 transition-all flex items-center justify-center gap-4 active:scale-95">
                   <Sparkles className="w-6 h-6" /> Publicar Voz MZ
                </button>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default CreatePostView;
