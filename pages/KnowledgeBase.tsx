import React, { useState } from 'react';
import { KNOWLEDGE_BASE } from '../constants';
import { Search, ChevronDown, ChevronRight, Tag } from 'lucide-react';

export const KnowledgeBase: React.FC = () => {
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = KNOWLEDGE_BASE.filter(kb => 
    kb.title.toLowerCase().includes(search.toLowerCase()) || 
    kb.content.toLowerCase().includes(search.toLowerCase()) ||
    kb.tags.some(t => t.includes(search.toLowerCase()))
  );

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Central Knowledge Base</h1>
        <p className="text-slate-500">Quick answers for hospital procedures and policies.</p>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for procedures, schedules, or insurance info..." 
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
        />
      </div>

      <div className="space-y-4">
        {filtered.map(kb => (
          <div key={kb.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 hover:shadow-md">
            <button 
              onClick={() => setOpenId(openId === kb.id ? null : kb.id)}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <div>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wide mb-1 inline-block">{kb.category}</span>
                <h3 className="text-lg font-semibold text-slate-800">{kb.title}</h3>
              </div>
              {openId === kb.id ? <ChevronDown className="text-slate-400" /> : <ChevronRight className="text-slate-400" />}
            </button>
            
            {openId === kb.id && (
              <div className="px-4 pb-4 animate-fade-in">
                <div className="p-4 bg-slate-50 rounded-lg text-slate-700 leading-relaxed border border-slate-100">
                  {kb.content}
                </div>
                <div className="flex gap-2 mt-3">
                  {kb.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 text-xs text-slate-500 bg-white border border-slate-200 px-2 py-1 rounded-full">
                      <Tag size={10} /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <p>No articles found matching "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
};