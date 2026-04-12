import type { Priority, Status } from '../types';

export const getPriorityColor = (priority: string): string => {
  switch (priority?.toUpperCase()) {
    case 'HIGH':   return '#d32f2f';
    case 'MEDIUM': return '#f57c00';
    case 'LOW':    return '#388e3c';
    default:       return '#757575';
  }
};

export const getPriorityLabel = (priority: string): string => {
  return priority?.charAt(0).toUpperCase() + priority?.slice(1).toLowerCase() || 'None';
};

export const getStatusColor = (status: Status | string): string => {
  switch (status) {
    case 'todo':        return '#757575';
    case 'in-progress': return '#1976d2';
    case 'done':        return '#388e3c';
    default:            return '#757575';
  }
};

export const getStatusLabel = (status: string): string => {
  return status
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
};

export const getRoleColor = (role: string): 'error' | 'primary' | 'default' => {
  switch (role) {
    case 'admin':  return 'error';
    case 'member': return 'primary';
    default:       return 'default';
  }
};

export const truncate = (str: string, max = 80): string =>
  str && str.length > max ? str.slice(0, max) + '...' : str;

export const initials = (name: string): string =>
  name
    ?.split(' ')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || '?';

export const pluralize = (count: number, word: string): string =>
  `${count} ${word}${count !== 1 ? 's' : ''}`;
