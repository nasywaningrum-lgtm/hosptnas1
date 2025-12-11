export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  ESCALATED = 'ESCALATED'
}

export enum TicketPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum Channel {
  WHATSAPP = 'WHATSAPP',
  EMAIL = 'EMAIL',
  VOICE = 'VOICE',
  WEB_PORTAL = 'WEB_PORTAL'
}

export enum Sentiment {
  POSITIVE = 'POSITIVE',
  NEUTRAL = 'NEUTRAL',
  NEGATIVE = 'NEGATIVE'
}

export interface Message {
  id: string;
  sender: 'user' | 'agent' | 'bot';
  text: string;
  timestamp: Date;
}

export interface PatientHistory {
  date: string;
  type: string;
  summary: string;
}

export interface Patient {
  id: string;
  name: string;
  mrn: string; // Medical Record Number
  age: number;
  phone: string;
  email: string;
  history: PatientHistory[];
}

export interface Ticket {
  id: string;
  patientId: string;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  channel: Channel;
  sentiment: Sentiment;
  assignedTo?: string; // Agent Name
  createdAt: Date;
  slaDueAt: Date;
  messages: Message[];
  unreadCount: number;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  content: string;
  tags: string[];
}