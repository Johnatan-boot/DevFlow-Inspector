import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, FolderGit2, ArrowRight } from 'lucide-react';

export default function Projects() {
  const projects = [
    { id: '1', name: 'devflow-api', desc: 'Backend Spring Boot API.', rep: 'github.com/user/devflow-api', score: 85 },
    { id: '2', name: 'react-dashboard', desc: 'Frontend em React Vite.', rep: 'github.com/user/react-dashboard', score: 92 },
    { id: '3', name: 'legacy-payment-service', desc: 'Sistema de pagamentos legado.', rep: 'github.com/user/legacy', score: 45 },
    { id: '4', name: 'mobile-app', desc: 'App React Native', rep: 'gitlab.com/user/mobile-app', score: null },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-mono tracking-tight text-gray-100">Projetos</h1>
          <p className="text-gray-500 mt-1">Gerencie seus repositórios e execute auditorias.</p>
        </div>
        <button className="flex items-center gap-2 bg-[#00FF41] hover:bg-[#00FF41]/80 text-black px-4 py-2 font-semibold rounded-lg transition-colors shadow-[0_0_15px_rgba(0,255,65,0.3)]">
          <Plus size={20} />
          <span>Novo Projeto</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center space-x-4 bg-[#0a0a0a] p-2 border border-white/5 rounded-xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Buscar projetos..." 
            className="w-full bg-transparent border-none focus:ring-0 text-gray-300 placeholder-gray-600 font-mono py-2 pl-10 pr-4 outline-none"
          />
        </div>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((p) => (
          <Link 
            key={p.id} 
            to={`/projects/${p.id}`}
            className="group p-5 bg-[#080808] border border-white/5 rounded-xl block hover:border-[#00FF41]/40 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-lg text-gray-400 group-hover:text-[#00FF41] transition-colors">
                  <FolderGit2 size={24} />
                </div>
              </div>
              {p.score !== null ? (
                <span className={`px-2 py-1 text-xs font-mono font-bold rounded ${
                  p.score >= 80 ? 'bg-[#00FF41]/10 text-[#00FF41]' : 
                  p.score >= 60 ? 'bg-yellow-400/10 text-yellow-400' : 
                  'bg-red-400/10 text-red-400'
                }`}>
                  {p.score} SCORE
                </span>
              ) : (
                <span className="px-2 py-1 text-xs font-mono font-medium rounded bg-gray-500/10 text-gray-400">
                  N/A
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-gray-200 mb-2 truncate">{p.name}</h3>
            <p className="text-gray-500 text-sm mb-4 line-clamp-2 min-h-[40px]">{p.desc}</p>
            
            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs font-mono text-gray-600 truncate max-w-[200px]">{p.rep}</span>
              <ArrowRight className="text-gray-600 group-hover:text-[#00FF41] transition-transform group-hover:translate-x-1" size={16} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
