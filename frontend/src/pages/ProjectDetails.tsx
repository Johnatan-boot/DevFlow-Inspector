import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Bug, FileCode, Clock, AlertTriangle, ShieldCheck, Info } from 'lucide-react';

export default function ProjectDetails() {
  const { id } = useParams();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Navigation */}
      <div className="flex items-center gap-4">
        <Link to="/projects" className="p-2 bg-[#0a0a0a] border border-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-100 flex items-center gap-3">
            devflow-api 
            <span className="px-2 py-1 rounded bg-[#00FF41]/10 text-[#00FF41] text-xs font-mono border border-[#00FF41]/20">ID: {id}</span>
          </h1>
          <a href="#" className="text-gray-500 font-mono text-sm hover:underline hover:text-[#00FF41]">github.com/user/devflow-api</a>
        </div>
        <div className="ml-auto">
          <button className="flex items-center gap-2 bg-[#00FF41] hover:bg-[#00FF41]/80 text-black px-6 py-2.5 font-bold rounded-lg transition-colors shadow-[0_0_15px_rgba(0,255,65,0.3)] animate-pulse">
            <Play size={18} fill="currentColor" />
            <span>Rodar Inspeção</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Column - Issues */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Bug className="text-red-400" />
              Problemas Encontrados (3)
            </h2>
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-red-500/10 text-red-400 text-xs font-bold border border-red-500/20">2 CRITICAL</span>
              <span className="px-2 py-1 rounded bg-yellow-400/10 text-yellow-400 text-xs font-bold border border-yellow-400/20">1 MEDIUM</span>
            </div>
          </div>

          <div className="space-y-3">
            {/* Issue 1 */}
            <div className="p-4 bg-[#0a0a0a] border border-red-500/20 rounded-xl relative overflow-hidden group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-200">Vazamento de Senha (Hardcoded)</h3>
                  <p className="text-sm text-gray-500 mt-1">Found hardcoded password in database configuration.</p>
                </div>
                <button className="text-xs font-mono px-3 py-1 bg-white/5 border border-white/10 rounded hover:bg-[#00FF41]/10 hover:text-[#00FF41] hover:border-[#00FF41]/30 transition-all">
                  CRIAR TAREFA
                </button>
              </div>
              <div className="mt-4 p-3 bg-black rounded-lg border border-white/5 font-mono text-xs text-gray-400">
                <span className="text-red-400 line-through">spring.datasource.password=master123</span><br />
                <span className="text-[#00FF41]">spring.datasource.password=&#36;&#123;DB_PASSWORD&#125;</span>
              </div>
            </div>

            {/* Issue 2 */}
            <div className="p-4 bg-[#0a0a0a] border border-red-500/20 rounded-xl relative overflow-hidden group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-200">Query SQL Suscetível a Injection</h3>
                  <p className="text-sm text-gray-500 mt-1">String concatenation used in native database query.</p>
                </div>
                <button className="text-xs font-mono px-3 py-1 bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/30 rounded">
                  TAREFA EXISTENTE
                </button>
              </div>
            </div>

            {/* Issue 3 */}
            <div className="p-4 bg-[#0a0a0a] border border-yellow-400/20 rounded-xl relative overflow-hidden group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-400"></div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-200">Tipagem Implícita (Any)</h3>
                  <p className="text-sm text-gray-500 mt-1">Variable mapping missing strong typing.</p>
                </div>
                <button className="text-xs font-mono px-3 py-1 bg-white/5 border border-white/10 rounded hover:bg-[#00FF41]/10 hover:text-[#00FF41] hover:border-[#00FF41]/30 transition-all">
                  CRIAR TAREFA
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Side Column - Metrics */}
        <div className="space-y-6">
          <div className="p-6 bg-[#080808] border border-white/5 rounded-xl flex flex-col items-center justify-center">
            <h3 className="text-gray-500 font-mono text-sm mb-4">SCORE DO PROJETO</h3>
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-white/5" />
                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="377" strokeDashoffset={377 - (377 * 85) / 100} className="text-[#00FF41] transition-all duration-1000 ease-out" />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-mono font-bold text-[#00FF41]">85</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#00FF41] flex items-center gap-1 font-mono">
              <ShieldCheck size={16} /> Qualidade Alta
            </p>
          </div>

          <div className="p-5 bg-[#0a0a0a] border border-white/5 rounded-xl">
            <h3 className="font-bold flex items-center gap-2 mb-4 text-gray-300">
              <Info size={18} /> Detalhes da Análise
            </h3>
            <ul className="space-y-3 font-mono text-sm">
              <li className="flex justify-between">
                <span className="text-gray-500">Última Execução</span>
                <span>Há 2 horas</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500">Tempo Duração</span>
                <span>2.4s</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500">Arquivos SC</span >
                <span>142</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
