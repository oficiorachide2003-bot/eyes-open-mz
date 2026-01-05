
import React from 'react';
import { Heart, MessageCircle, UserPlus, Radio, Bell, Settings } from 'lucide-react';

const NotificationsView: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-black">Notificações</h2>
        <button className="p-2 text-slate-500 hover:text-white transition-colors"><Settings className="w-6 h-6" /></button>
      </div>

      <div className="space-y-4">
        {[
          { type: 'like', user: 'Sofia M.', content: 'curtiu seu Vox sobre IA', icon: Heart, color: 'text-rose-500' },
          { type: 'live', user: 'Eyes Open MZ', content: 'está ao vivo agora!', icon: Radio, color: 'text-indigo-500', isNew: true },
          { type: 'comment', user: 'João Silva', content: 'comentou por voz no seu post', icon: MessageCircle, color: 'text-blue-500' },
          { type: 'follow', user: 'Ana Costa', content: 'começou a seguir você', icon: UserPlus, color: 'text-emerald-500' },
        ].map((notif, i) => (
          <div key={i} className={`p-5 rounded-3xl border transition-all flex items-start gap-4 ${notif.isNew ? 'bg-indigo-600/5 border-indigo-500/20' : 'bg-slate-900 border-slate-800'}`}>
            <div className={`p-3 rounded-2xl bg-slate-800 ${notif.color}`}>
              <notif.icon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">
                <span className="font-black text-white">{notif.user}</span> {notif.content}
              </p>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1 block">Há 5 minutos</span>
            </div>
            {notif.isNew && <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsView;
