export type TicketCategory =
  | 'Booking & Schedule'
  | 'Billing & Refund'
  | 'Prescription Issue'
  | 'Provider Dispute'
  | 'Technical'
  | 'General Inquiry';

export type TicketPriority = 'Urgent' | 'High' | 'Medium' | 'Low';

export type TicketStatus = 'Open' | 'In Progress' | 'Waiting for User' | 'Resolved' | 'Closed';

export type RequesterRole = 
  | 'patient' 
  | 'doctor' 
  | 'clinic' 
  | 'hospital' 
  | 'pharmacy' 
  | 'laboratory' 
  | 'radiology' 
  | 'ambulance' 
  | 'paramedic' 
  | 'bloodbank' 
  | 'equipment'
  | 'admin'
  | 'guest';

export interface SupportMessage {
  id: string;
  senderName: string;
  senderRole: RequesterRole | 'agent' | 'admin';
  senderAvatar?: string;
  message: string;
  timestamp: string;
  isInternalNote?: boolean;
}

export interface SupportTimelineEvent {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  details?: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  userName: string;
  userRole: RequesterRole;
  userAvatar: string;
  userEmail?: string;
  userPhone?: string;
  clinicBranch?: string;
  category: TicketCategory;
  subject: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo: string;
  assignedAgent?: {
    id: string;
    name: string;
    role: string;
    avatar: string;
  };
  createdAt: string;
  updatedAt?: string;
  resolvedAt?: string;
  resolutionNote?: string;
  slaRemainingMinutes: number;
  slaTargetMinutes?: number;
  slaStatus?: 'Within SLA' | 'Approaching Breach' | 'Breached';
  description: string;
  linkedRecord?: {
    type: 'Appointment' | 'Invoice' | 'Prescription' | 'Referral';
    id: string;
    summary: string;
  };
  messages?: SupportMessage[];
  timeline?: SupportTimelineEvent[];
}

export interface HelpArticle {
  id: string;
  title: string;
  category: 'Billing' | 'Appointments' | 'Prescriptions' | 'ABHA & Privacy' | 'Clinic Operations' | 'Technical';
  targetRoles: RequesterRole[];
  summary: string;
  content: string;
  readTime: string;
  helpfulCount: number;
}

export interface SLAConfigItem {
  priority: TicketPriority;
  targetMinutes: number;
  label: string;
  description: string;
}

export interface DemoSupportAgent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  activeTicketsCount: number;
}
