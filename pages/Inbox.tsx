import React, { useState, useEffect } from 'react';
import { MOCK_TICKETS, MOCK_PATIENTS } from '../constants';
import { Ticket, TicketStatus, Channel, Sentiment } from '../types';
import { Search, Filter, MessageCircle, Mail, Phone, Globe, AlertCircle, Smile, Meh, Frown, Inbox as InboxIcon } from 'lucide-react';
import { TicketDetail } from '../components/TicketDetail';

export const Inbox: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [filter, setFilter] = useState('ALL');

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);
  const selectedPatient = selectedTicket ? MOCK_PATIENTS[selectedTicket.patientId] : undefined;

  const getChannelIcon = (channel: Channel) => {
    switch(channel) {
      case Channel.WHATSAPP: return <MessageCircle size={16} className="text-green-500" />;
      case Channel.EMAIL: return <Mail size={16} className="text-blue-500" />;
      case Channel.VOICE: return <Phone size={16} className="text-purple-500" />;
      case Channel.WEB_PORTAL: return <Globe size={16} className="text-orange-500" />;
    }
  };

  const getSentimentIcon = (sentiment: Sentiment) => {
    switch(sentiment) {
      case Sentiment.POSITIVE: return <Smile size={16} className="text-green-500" />;
      case Sentiment.NEUTRAL: return <Meh size={16} className="text-slate-400" />;
      case Sentiment.NEGATIVE: return <Frown size={16} className="text-red-500" />;
    }
  };

  return (
    <div className="flex h-screen md:h-[calc(100vh-theme(spacing.0))] overflow-hidden bg-white md:rounded-tl-2xl border-l border-slate-200">
      {/* Ticket List Sidebar */}
      <div className={`${selectedTicketId ? 'hidden md:flex' : 'flex'} w-full md:w-96 flex-col border-r border-slate-200 bg-white`}>
        <div className="p-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Unified Inbox</h2>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search ID, Name, Content..." 
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['ALL', 'OPEN', 'URGENT', 'WHATSAPP'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${filter === f ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {tickets.map(ticket => {
             const patient = MOCK_PATIENTS[ticket.patientId];
             const isUrgent = ticket.slaDueAt.getTime() - Date.now() < 1000 * 60 * 60; // Less than 1 hour

             return (
              <div 
                key={ticket.id}
                onClick={() => setSelectedTicketId(ticket.id)}
                className={`p-4 border-b border-slate-50 cursor-pointer hover:bg-slate-50 transition-colors ${selectedTicketId === ticket.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : 'border-l-4 border-l-transparent'}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-2">
                    {getChannelIcon(ticket.channel)}
                    <span className="font-semibold text-sm text-slate-900">{patient?.name || 'Unknown'}</span>
                  </div>
                  <span className="text-xs text-slate-400">{ticket.createdAt.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
                
                <h4 className="text-sm font-medium text-slate-700 mb-1 truncate">{ticket.subject}</h4>
                <p className="text-xs text-slate-500 truncate mb-2">
                  {ticket.messages[ticket.messages.length - 1]?.text}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {isUrgent && (
                      <span className="flex items-center gap-1 text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-medium">
                        <AlertCircle size={10} /> SLA Risk
                      </span>
                    )}
                    <div className="flex items-center gap-1 text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                      {getSentimentIcon(ticket.sentiment)}
                      <span>AI Score</span>
                    </div>
                  </div>
                  {ticket.unreadCount > 0 && (
                    <span className="w-5 h-5 flex items-center justify-center bg-blue-600 text-white text-xs font-bold rounded-full">{ticket.unreadCount}</span>
                  )}
                </div>
              </div>
             );
          })}
        </div>
      </div>

      {/* Detail View */}
      <div className={`flex-1 flex flex-col h-full bg-slate-50 ${!selectedTicketId ? 'hidden md:flex' : 'flex'}`}>
        {selectedTicket && selectedPatient ? (
          <TicketDetail 
            ticket={selectedTicket} 
            patient={selectedPatient} 
            onBack={() => setSelectedTicketId(null)}
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
            <InboxIcon size={64} className="mb-4 text-slate-200" />
            <p className="text-lg font-medium">Select a ticket to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};