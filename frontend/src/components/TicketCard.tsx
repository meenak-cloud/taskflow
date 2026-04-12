import { Card, CardContent, Box, Typography, Chip } from '@mui/material';
import { Ticket } from '../services/ticketService';
import { StatusBadge } from './StatusBadge';
import { UserAvatar } from './UserAvatar';

interface TicketCardProps {
  ticket: Ticket;
  onClick?: () => void;
}

export const TicketCard = ({ ticket, onClick }: TicketCardProps) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#d32f2f';
      case 'medium':
        return '#f57c00';
      case 'low':
        return '#388e3c';
      default:
        return '#757575';
    }
  };

  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        mb: 2,
        '&:hover': onClick ? { boxShadow: 3 } : {}
      }}
    >
      <CardContent>
        <Typography variant="subtitle1" fontWeight="bold" mb={1}>
          {ticket.title}
        </Typography>
        <Typography variant="body2" color="textSecondary" mb={2}>
          {ticket.description?.substring(0, 100)}...
        </Typography>
        <Box display="flex" justifyContent="space-between" alignItems="center" gap={1}>
          <Box display="flex" gap={1}>
            <StatusBadge status={ticket.status} />
            <Chip
              label={ticket.priority.toUpperCase()}
              size="small"
              sx={{
                backgroundColor: getPriorityColor(ticket.priority),
                color: '#fff'
              }}
            />
          </Box>
          {ticket.assignee_id && <UserAvatar name={`User ${ticket.assignee_id}`} size="small" />}
        </Box>
      </CardContent>
    </Card>
  );
};
