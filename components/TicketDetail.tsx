import React, { useState, useRef, useEffect } from 'react';
import { Ticket, Patient, TicketStatus } from '../types';
import { ArrowLeft, Send, Sparkles, MoreVertical, Clock, CheckCircle, User, Bot, AlertTriangle, FileText, Phone, Mail } from 'lucide-react';
import { generateSmartResponse, suggestNextAction } from '../services/geminiService';
import { KNOWLEDGE_BASE } from '../constants';

interface Props {
  ticket: Ticket;
  patient: Patient;
  onBack: () => void;
}

export const TicketDetail: React.FC<Props> = ({ ticket, patient, onBack }) => {
  const [messages, setMessages] = useState(ticket.messages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [aiDraft, setAiDraft] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
    // Load initial suggestions
    const lastMsg = messages[messages.length - 1];
    if (lastMsg && lastMsg.sender === 'user') {
        suggestNextAction(lastMsg.text).then(setSuggestions);
    }
  }, [messages, ticket.id]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMsg = {
      id: Date.now().toString(),
      sender: 'agent' as const,
      text: input,
      timestamp: new Date()
    };

    setMessages([...messages, newMsg]);
    setInput('');
    setAiDraft(null);
    setSuggestions([]);
  };

  const handleGenerateAI = async () => {
    setIsTyping(true);
    const lastUserMsg = [...messages].reverse().find(m => m.sender === 'user');
    
    // Find relevant KB article (mock logic)
    const relevantKB = KNOWLEDGE_BASE.find(kb => 
        lastUserMsg?.text.toLowerCase().includes(kb.tags[0]) || 
        ticket.subject.toLowerCase().includes(kb.tags[0])
    );

    const draft = await generateSmartResponse(
      patient.name,
      patient.history.map(h => h.summary).join('; '),
      lastUserMsg?.text || '',
      relevantKB ? relevantKB.content : "No specific KB article found."
    );
    
    setAiDraft(draft);
    setIsTyping(false);
  };

  const applyDraft = () => {
    if (aiDraft) {
      setInput(aiDraft);
      setAiDraft(null);
    }
  };

  return (
    <div className="flex h-full w-full">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full bg-slate-50 relative">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 p-4 flex justify-between items-center shadow-sm z-10">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="md:hidden p-2 hover:bg-slate-100 rounded-full">
              <ArrowLeft size={20} className="text-slate-600" />
            </button>
            <div>
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                {ticket.subject}
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{ticket.id}</span>
              </h3>
              <p className="text-xs text-slate-500">
                Via {ticket.channel} • Due {ticket.slaDueAt.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
              <CheckCircle size={20} />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
              <div className={`flex gap-3 max-w-[80%] ${msg.sender === 'user' ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                  msg.sender === 'user' ? 'bg-slate-200' : msg.sender === 'bot' ? 'bg-purple-100' : 'bg-blue-100'
                }`}>
                  {msg.sender === 'user' ? <User size={14} className="text-slate-600"/> : 
                   msg.sender === 'bot' ? <Bot size={14} className="text-purple-600"/> : 
                   <User size={14} className="text-blue-600"/>}
                </div>
                <div>
                  <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === 'user' ? 'bg-white border border-slate-200 text-slate-800 rounded-tl-none' : 
                    msg.sender === 'bot' ? 'bg-purple-50 border border-purple-100 text-purple-900' :
                    'bg-blue-600 text-white rounded-tr-none'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 block px-1">
                    {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
              </div>
            </div>
          ))}
          
          {/* AI Draft Preview */}
          {aiDraft && (
            <div className="flex justify-end animate-fade-in">
              <div className="max-w-[80%] bg-amber-50 border border-amber-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 text-amber-700 mb-2 font-semibold text-xs uppercase tracking-wide">
                  <Sparkles size={12} /> AI Draft Recommendation
                </div>
                <p className="text-sm text-slate-800 mb-3">{aiDraft}</p>
                <div className="flex gap-2">
                  <button onClick={applyDraft} className="text-xs bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg font-medium transition-colors">
                    Use this
                  </button>
                  <button onClick={() => setAiDraft(null)} className="text-xs bg-white border border-amber-200 text-amber-700 hover:bg-amber-50 px-3 py-1.5 rounded-lg font-medium transition-colors">
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-white p-4 border-t border-slate-200">
           {suggestions.length > 0 && (
             <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
               {suggestions.map((s, i) => (
                 <button key={i} onClick={() => setInput(s)} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap">
                   {s}
                 </button>
               ))}
             </div>
           )}
          <div className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your response..."
              className="w-full resize-none bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              rows={2}
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 bottom-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Send size={16} />
            </button>
            <button 
              onClick={handleGenerateAI}
              disabled={isTyping}
              className="absolute right-12 bottom-2 p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              title="Generate AI Response"
            >
              <Sparkles size={18} className={isTyping ? "animate-pulse" : ""} />
            </button>
          </div>
        </div>
      </div>

      {/* 360 Patient Sidebar (Desktop Only) */}
      <div className="hidden xl:flex w-80 bg-white border-l border-slate-200 flex-col h-full overflow-y-auto">
        <div className="p-6 border-b border-slate-100 text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center text-blue-600 text-2xl font-bold">
            {patient.name.charAt(0)}
          </div>
          <h2 className="text-lg font-bold text-slate-900">{patient.name}</h2>
          <p className="text-sm text-slate-500">{patient.mrn}</p>
          <div className="mt-4 flex justify-center gap-4 text-sm">
            <div className="text-center">
              <span className="block font-bold text-slate-800">{patient.age}</span>
              <span className="text-slate-400 text-xs">Age</span>
            </div>
            <div className="text-center">
              <span className="block font-bold text-slate-800">BPJS</span>
              <span className="text-slate-400 text-xs">Ins.</span>
            </div>
          </div>
        </div>

        <div className="p-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Contact Info</h4>
          <div className="space-y-3">
             <div className="flex items-center gap-3 text-sm text-slate-600">
               <Phone size={16} className="text-slate-400" /> {patient.phone}
             </div>
             <div className="flex items-center gap-3 text-sm text-slate-600">
               <Mail size={16} className="text-slate-400" /> {patient.email}
             </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-100 flex-1">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">History Timeline</h4>
          <div className="relative border-l border-slate-200 ml-2 space-y-6">
            {patient.history.length > 0 ? patient.history.map((h, i) => (
              <div key={i} className="pl-4 relative">
                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-blue-400 border-2 border-white"></div>
                <span className="text-xs text-slate-400 block mb-0.5">{h.date}</span>
                <h5 className="text-sm font-semibold text-slate-800">{h.type}</h5>
                <p className="text-xs text-slate-500 mt-1">{h.summary}</p>
              </div>
            )) : (
              <p className="pl-4 text-sm text-slate-400 italic">No previous history.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};