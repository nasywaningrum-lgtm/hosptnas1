import { Ticket, TicketStatus, TicketPriority, Channel, Sentiment, Patient, KnowledgeArticle } from './types';

export const MOCK_PATIENTS: Record<string, Patient> = {
  'p1': {
    id: 'p1',
    name: 'Budi Santoso',
    mrn: 'MRN-2024-001',
    age: 45,
    phone: '+62 812-3456-7890',
    email: 'budi.s@example.com',
    history: [
      { date: '2023-10-15', type: 'Appointment', summary: 'Cardiology Checkup - Dr. Hartono' },
      { date: '2023-09-01', type: 'Billing', summary: 'Inpatient Bill Payment - Lunas' }
    ]
  },
  'p2': {
    id: 'p2',
    name: 'Siti Aminah',
    mrn: 'MRN-2024-002',
    age: 32,
    phone: '+62 813-9999-8888',
    email: 'siti.am@example.com',
    history: [
      { date: '2023-11-20', type: 'Emergency', summary: 'Acute Gastritis' }
    ]
  },
  'p3': {
    id: 'p3',
    name: 'Rudi Hermawan',
    mrn: 'MRN-2024-003',
    age: 28,
    phone: '+62 856-7777-6666',
    email: 'rudi.h@example.com',
    history: []
  }
};

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'T-1001',
    patientId: 'p1',
    subject: 'Complaint about medication delay',
    status: TicketStatus.OPEN,
    priority: TicketPriority.HIGH,
    channel: Channel.WHATSAPP,
    sentiment: Sentiment.NEGATIVE,
    assignedTo: 'Agent Sarah',
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
    slaDueAt: new Date(Date.now() + 1000 * 60 * 30), // Due in 30 mins
    unreadCount: 1,
    messages: [
      { id: 'm1', sender: 'user', text: 'Halo, saya sudah menunggu obat saya selama 2 jam. Kenapa lama sekali?', timestamp: new Date(Date.now() - 1000 * 60 * 30) }
    ]
  },
  {
    id: 'T-1002',
    patientId: 'p2',
    subject: 'Inquiry about Poli Gigi schedule',
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.MEDIUM,
    channel: Channel.WEB_PORTAL,
    sentiment: Sentiment.NEUTRAL,
    assignedTo: 'Agent Budi',
    createdAt: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
    slaDueAt: new Date(Date.now() + 1000 * 60 * 240),
    unreadCount: 0,
    messages: [
      { id: 'm2', sender: 'user', text: 'Apakah dokter gigi praktek hari Sabtu?', timestamp: new Date(Date.now() - 1000 * 60 * 120) },
      { id: 'm3', sender: 'bot', text: 'Halo Ibu Siti, terima kasih telah menghubungi HOSPTNAS. Saya akan menghubungkan Anda dengan staf kami.', timestamp: new Date(Date.now() - 1000 * 60 * 119) },
      { id: 'm4', sender: 'agent', text: 'Selamat siang Bu Siti, untuk hari Sabtu Poli Gigi buka jam 08.00 - 12.00.', timestamp: new Date(Date.now() - 1000 * 60 * 100) }
    ]
  },
  {
    id: 'T-1003',
    patientId: 'p3',
    subject: 'Insurance Claim Issue',
    status: TicketStatus.OPEN,
    priority: TicketPriority.CRITICAL,
    channel: Channel.EMAIL,
    sentiment: Sentiment.NEGATIVE,
    createdAt: new Date(Date.now() - 1000 * 60 * 5),
    slaDueAt: new Date(Date.now() + 1000 * 60 * 15), // Due very soon
    unreadCount: 1,
    messages: [
      { id: 'm5', sender: 'user', text: 'Klaim BPJS saya ditolak karena kesalahan input dari RS. Tolong segera diperbaiki atau saya lapor!', timestamp: new Date(Date.now() - 1000 * 60 * 5) }
    ]
  }
];

export const KNOWLEDGE_BASE: KnowledgeArticle[] = [
  {
    id: 'KB-001',
    title: 'Jadwal Praktek Dokter Umum',
    category: 'General',
    content: 'Dokter umum tersedia 24 jam di IGD. Untuk Poliklinik, Senin-Jumat 08.00-16.00, Sabtu 08.00-12.00.',
    tags: ['jadwal', 'dokter', 'umum']
  },
  {
    id: 'KB-002',
    title: 'Prosedur Klaim BPJS Kesehatan',
    category: 'Insurance',
    content: 'Pasien wajib membawa kartu BPJS asli, KTP, dan surat rujukan dari Faskes 1. Pendaftaran dilakukan di Loket 3.',
    tags: ['bpjs', 'asuransi', 'klaim']
  },
  {
    id: 'KB-003',
    title: 'Jam Besuk Pasien Rawat Inap',
    category: 'Facilities',
    content: 'Pagi: 11.00 - 13.00 WIB. Sore: 17.00 - 19.00 WIB. Anak di bawah 12 tahun dilarang masuk area rawat inap.',
    tags: ['besuk', 'rawat inap', 'aturan']
  }
];