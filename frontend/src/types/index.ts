export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'member';
  created_at: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  owner_id: number;
  owner_name?: string;
  ticket_count?: number;
  created_at: string;
}

export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: string;
  project_id: number;
  project_name?: string;
  assignee_id: number | null;
  assignee_name?: string;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: number;
  content: string;
  ticket_id: number;
  author_id: number;
  author_name: string;
  created_at: string;
}

export interface Label {
  id: number;
  name: string;
  color: string;
  project_id: number;
}

export interface Notification {
  id: number;
  user_id: number;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  ticket_id?: number;
  created_at: string;
}

export interface ActivityLog {
  id: number;
  user_id: number;
  user_name: string;
  action: string;
  entity_type: 'ticket' | 'project' | 'user' | 'comment';
  entity_id: number;
  entity_title: string;
  created_at: string;
}

export interface DashboardStats {
  totalTickets: number;
  openTickets: number;
  inProgressTickets: number;
  doneTickets: number;
  teamMembers: number;
  totalProjects: number;
}

export interface ReportData {
  statusBreakdown: { status: string; count: number }[];
  priorityBreakdown: { priority: string; count: number }[];
  ticketsOverTime: { date: string; count: number }[];
  completionRate: number;
}

export interface SearchResult {
  tickets: Ticket[];
  projects: Project[];
  users: User[];
}

export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';
export type Status = 'todo' | 'in-progress' | 'done';
export type Theme = 'light' | 'dark';
