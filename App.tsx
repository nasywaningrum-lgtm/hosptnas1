import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Inbox } from './pages/Inbox';
import { KnowledgeBase } from './pages/KnowledgeBase';

const App: React.FC = () => {
  // Simple role management for demo purposes
  const [userRole, setUserRole] = useState<'manager' | 'agent'>('manager');

  return (
    <Router>
      <div className="flex bg-slate-50 min-h-screen">
        <Sidebar userRole={userRole} />
        
        {/* Main Content Wrapper */}
        <div className="flex-1 md:ml-64 relative">
            
          {/* Role Switcher (For Demo Only) */}
          <div className="fixed top-4 right-4 z-50 bg-white/90 backdrop-blur border border-slate-200 p-1.5 rounded-lg shadow-sm flex text-xs">
            <button 
              onClick={() => setUserRole('manager')}
              className={`px-3 py-1 rounded-md transition-colors ${userRole === 'manager' ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Manager View
            </button>
            <button 
              onClick={() => setUserRole('agent')}
              className={`px-3 py-1 rounded-md transition-colors ${userRole === 'agent' ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Agent View (Mobile)
            </button>
          </div>

          <Routes>
            <Route path="/" element={<Inbox />} />
            <Route 
              path="/dashboard" 
              element={userRole === 'manager' ? <Dashboard /> : <Navigate to="/" replace />} 
            />
            <Route path="/kb" element={<KnowledgeBase />} />
            <Route path="/settings" element={<div className="p-8">Settings Placeholder</div>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;