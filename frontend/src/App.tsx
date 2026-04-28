import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Terminal, 
  LayoutDashboard, 
  FolderGit2, 
  Settings, 
  LogOut,
  Menu,
  X,
  Code2,
  Bug,
  Activity
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';

function Sidebar({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (val: boolean) => void }) {
  const location = useLocation();

  const links = [
    { path: '/', label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { path: '/projects', label: 'Projetos', icon: <FolderGit2 size={20} /> },
    { path: '/settings', label: 'Configurações', icon: <Settings size={20} /> },
  ];

  return (
    <aside 
      className={`fixed top-0 left-0 z-40 h-screen w-64 border-r border-[#00FF41]/20 bg-[#080808] transition-transform duration-300 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
    >
      <div className="flex h-full flex-col px-4 py-6">
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#00FF41]/30 bg-[#00FF41]/10 text-[#00FF41]">
            <Terminal size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter text-[#00FF41]">DevFlow</h1>
            <p className="text-xs text-gray-500 font-mono tracking-widest">INSPECTOR</p>
          </div>
          <button className="ml-auto md:hidden text-gray-400" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {links.map((link) => {
            const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200 ${
                  isActive 
                    ? 'bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/20' 
                    : 'text-gray-400 hover:bg-[#121212] hover:text-gray-200'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.icon}
                <span className="font-medium text-sm">{link.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto pt-4 border-t border-[#00FF41]/10">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-gray-400 transition-colors hover:bg-red-500/10 hover:text-red-400">
            <LogOut size={20} />
            <span className="font-medium text-sm">Sair</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#030303] text-gray-300 font-sans selection:bg-[#00FF41] selection:text-black">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="p-4 md:ml-64 relative">
        <button 
          className="md:hidden flex items-center justify-center p-2 text-gray-400 hover:text-[#00FF41] mb-4"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={24} />
        </button>

        <main className="mx-auto max-w-6xl">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path="/settings" element={
              <div className="flex flex-col items-center justify-center h-[70vh]">
                <Settings size={48} className="text-[#00FF41]/50 mb-4 animate-[spin_4s_linear_infinite]" />
                <h2 className="text-2xl font-mono text-[#00FF41]">Configurações</h2>
                <p className="text-gray-500 mt-2">Página em construção (Fase 3)</p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </div>
  );
}
