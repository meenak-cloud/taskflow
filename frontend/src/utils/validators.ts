export const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isStrongPassword = (password: string): boolean =>
  password.length >= 8;

export const isRequired = (value: string): boolean =>
  value.trim().length > 0;

export const maxLength = (value: string, max: number): boolean =>
  value.length <= max;

export interface ValidationError {
  field: string;
  message: string;
}

export const validateTicketForm = (data: {
  title: string;
  description: string;
  priority: string;
  project_id: number | string;
}): ValidationError[] => {
  const errors: ValidationError[] = [];
  if (!isRequired(data.title))       errors.push({ field: 'title', message: 'Title is required' });
  if (!maxLength(data.title, 120))   errors.push({ field: 'title', message: 'Title must be under 120 characters' });
  if (!data.project_id)              errors.push({ field: 'project_id', message: 'Project is required' });
  return errors;
};

export const validateProjectForm = (data: {
  name: string;
  description: string;
}): ValidationError[] => {
  const errors: ValidationError[] = [];
  if (!isRequired(data.name))       errors.push({ field: 'name', message: 'Project name is required' });
  if (!maxLength(data.name, 80))    errors.push({ field: 'name', message: 'Name must be under 80 characters' });
  return errors;
};

export const validatePasswordChange = (data: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): ValidationError[] => {
  const errors: ValidationError[] = [];
  if (!isRequired(data.currentPassword)) errors.push({ field: 'currentPassword', message: 'Current password required' });
  if (!isStrongPassword(data.newPassword)) errors.push({ field: 'newPassword', message: 'Password must be at least 8 characters' });
  if (data.newPassword !== data.confirmPassword) errors.push({ field: 'confirmPassword', message: 'Passwords do not match' });
  return errors;
};
