import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Bug, Code2, FolderGit2, CheckCircle, Clock } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Projetos Totais', value: '4', icon: <FolderGit2 className="text-blue-400" size={24} />, bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { label: 'Qualidade Média', value: '82%', icon: <Activity className="text-[#00FF41]" size={24} />, bg: 'bg-[#00FF41]/10', border: 'border-[#00FF41]/20' },
    { label: 'Issues Críticos', value: '3', icon: <Bug className="text-red-400" size={24} />, bg: 'bg-red-500/10', border: 'border-red-500/20' },
  ];

  const recentProjects = [
    { id: '1', name: 'devflow-api', score: 85, status: 'ANALYZED', timeAgo: '2 horas' },
    { id: '2', name: 'react-dashboard', score: 92, status: 'ANALYZED', timeAgo: 'Ontem' },
    { id: '3', name: 'legacy-payment-service', score: 45, status: 'NEEDS_REVIEW', timeAgo: '3 dias' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 slide-in-from-bottom-4">
      <div>
        <h1 className="text-3xl font-mono tracking-tight text-gray-100">Visão Geral</h1>
        <p className="text-gray-500 mt-1">Acompanhe a saúde dos seus projetos.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <div key={i} className={`p-6 rounded-xl border ${s.border} bg-[#0a0a0a] relative overflow-hidden group`}>
            <div className={`absolute top-0 right-0 p-4 opacity-50 transform group-hover:scale-110 transition-transform duration-300`}>
              <div className={`p-3 rounded-full ${s.bg}`}>
                {s.icon}
              </div>
            </div>
            <p className="text-gray-400 text-sm font-medium">{s.label}</p>
            <p className="text-4xl font-mono font-bold mt-2 text-gray-100">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Projects */}
      <div className="border border-[#00FF41]/10 bg-[#080808] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#00FF41]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#00FF41]/10 rounded-lg">
              <Code2 className="text-[#00FF41]" size={20} />
            </div>
            <h2 className="text-lg font-semibold text-gray-200">Análises Recentes</h2>
          </div>
          <Link to="/projects" className="text-sm text-[#00FF41] hover:underline font-mono">
            VER TODOS
          </Link>
        </div>
        <div className="divide-y divide-white/5">
          {recentProjects.map((p) => (
            <div key={p.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.01] transition-colors">
              <div className="flex items-start sm:items-center gap-4">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border border-white/5 font-mono font-bold ${
                  p.score >= 80 ? 'text-[#00FF41] bg-[#00FF41]/10' : 
                  p.score >= 60 ? 'text-yellow-400 bg-yellow-400/10' : 
                  'text-red-400 bg-red-400/10'
                }`}>
                  {p.score}
                </div>
                <div>
                  <Link to={`/projects/${p.id}`} className="font-semibold text-gray-200 hover:text-[#00FF41] transition-colors text-lg">
                    {p.name}
                  </Link>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {p.timeAgo}
                    </span>
                    <span className="flex items-center gap-1 text-[#00FF41]">
                      <CheckCircle size={12} /> {p.status}
                    </span>
                  </div>
                </div>
              </div>
              <Link 
                to={`/projects/${p.id}`}
                className="px-4 py-2 border border-[#00FF41]/30 text-[#00FF41] rounded-lg text-sm font-medium hover:bg-[#00FF41]/10 transition-colors self-start sm:self-auto text-center"
              >
                Ver Detalhes
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
