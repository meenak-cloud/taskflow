export const PRIORITY_OPTIONS = [
  { value: 'HIGH', label: 'High' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'LOW', label: 'Low' },
] as const;

export const STATUS_OPTIONS = [
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
] as const;

export const ROLE_OPTIONS = [
  { value: 'admin', label: 'Admin' },
  { value: 'member', label: 'Member' },
] as const;

export const DEFAULT_PAGE_SIZE = 20;
export const DEBOUNCE_MS = 300;
export const TOAST_DURATION = 4000;
export const MAX_COMMENT_LENGTH = 2000;
export const MAX_TITLE_LENGTH = 120;
export const MAX_NAME_LENGTH = 80;
export const MAX_DESCRIPTION_LENGTH = 5000;

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  BOARD: '/board',
  PROJECTS: '/projects',
  TICKETS: '/tickets',
  USERS: '/users',
  REPORTS: '/reports',
  ACTIVITY: '/activity',
  SETTINGS: '/settings',
  TICKET_DETAIL: (id: number | string) => `/tickets/${id}`,
  PROJECT_DETAIL: (id: number | string) => `/projects/${id}`,
} as const;

export const QUERY_KEYS = {
  TICKETS: 'tickets',
  TICKET: (id: number) => ['ticket', id],
  PROJECTS: 'projects',
  PROJECT: (id: number) => ['project', id],
  USERS: 'users',
  DASHBOARD: 'dashboard',
  ACTIVITY: 'activity',
  NOTIFICATIONS: 'notifications',
  REPORTS: 'reports',
  SEARCH: (q: string) => ['search', q],
  COMMENTS: (ticketId: number) => ['comments', ticketId],
  LABELS: (projectId: number) => ['labels', projectId],
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
} as const;
