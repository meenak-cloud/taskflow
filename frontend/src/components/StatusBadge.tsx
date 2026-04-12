import { Chip } from '@mui/material';

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const getColor = (status: string): 'default' | 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success' => {
    switch (status) {
      case 'todo':
        return 'default';
      case 'in-progress':
        return 'success';
      case 'done':
        return 'success';
      default:
        return 'default';
    }
  };

  const getLabel = (status: string) => {
    return status
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return <Chip label={getLabel(status)} color={getColor(status)} size="small" />;
};
