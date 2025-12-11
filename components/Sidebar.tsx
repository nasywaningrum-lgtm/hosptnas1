import React from 'react';
import { LayoutDashboard, Inbox, BookOpen, Settings, LogOut, Activity } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  userRole: 'manager' | 'agent';
}

export const Sidebar: React.FC<SidebarProps> = ({ userRole }) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800';
  };

  return (
    <div className="hidden md:flex flex-col w-64 bg-slate-900 h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-500 p-2 rounded-lg">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">HOSPTNAS</h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {userRole === 'manager' && (
          <Link to="/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard')}`}>
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </Link>
        )}
        
        <Link to="/" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/')}`}>
          <Inbox size={20} />
          <span className="font-medium">Unified Inbox</span>
          <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">3</span>
        </Link>

        <Link to="/kb" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/kb')}`}>
          <BookOpen size={20} />
          <span className="font-medium">Knowledge Base</span>
        </Link>

        <Link to="/settings" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/settings')}`}>
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </Link>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white cursor-pointer transition-colors">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </div>
      </div>
    </div>
  );
};