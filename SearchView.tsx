
import React, { useState, useEffect } from 'react';
import { Search, UserPlus, Check, UserCheck } from 'lucide-react';
import { User } from '../types';

interface SearchViewProps {
  onProfileClick: (userId: string) => void;
}

const SearchView: React.FC<SearchViewProps> = ({ onProfileClick }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const allUsers = JSON.parse(localStorage.getItem('eyes_open_users') || '[]');
    // Transformar dados brutos em objetos User compatíveis
    setUsers(allUsers);
  }, []);

  const filteredUsers = users.filter(u => 
    u.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="relative group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-500 group-focus-within:text-dynamic-accent transition-colors" />
        <input 
          type="text" 
          placeholder="Procurar observadores no MZ..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-900/50 border border-slate-800 rounded-[2.5rem] py-5 pl-16 pr-8 text-lg focus:ring-4 focus:ring-dynamic-accent/10 outline-none transition-all"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <div 
              key={user.id} 
              onClick={() => onProfileClick(user.id)}
              className="bg-slate-900 border border-slate-800 p-6 rounded-[2.5rem] flex items-center justify-between group hover:border-dynamic-accent transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img src={user.avatar} className="w-16 h-16 rounded-[1.25rem] object-cover border-2 border-slate-800 group-hover:border-dynamic-accent transition-all" alt="" />
                  {/* Status Indicator */}
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-slate-900 ${user.onlineStatus === 'online' ? 'bg-blue-500' : 'bg-emerald-500'}`} />
                </div>
                <div>
                  <h3 className="font-black text-white group-hover:text-dynamic-accent transition-colors">{user.displayName}</h3>
                  <p className="text-xs font-bold text-slate-500">@{user.username}</p>
                </div>
              </div>
              <div className="p-3 bg-slate-800 rounded-2xl text-slate-500 group-hover:bg-dynamic-accent group-hover:text-slate-950 transition-all">
                <UserCheck className="w-5 h-5" />
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20 opacity-20">
            <p className="font-black uppercase tracking-widest">Nenhum usuário encontrado</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchView;
