import { Box, Typography, Chip } from '@mui/material';
import { Ticket } from '../services/ticketService';
import { TicketCard } from './TicketCard';

interface KanbanColumnProps {
  title: string;
  tickets: Ticket[];
  onAddTicket?: () => void;
  onTicketClick?: (ticket: Ticket) => void;
}

export const KanbanColumn = ({
  title,
  tickets,
  onAddTicket,
  onTicketClick
}: KanbanColumnProps) => {
  return (
    <Box
      sx={{
        flex: 1,
        backgroundColor: '#f5f5f5',
        borderRadius: 1,
        p: 2,
        minHeight: '600px'
      }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight="bold">
          {title}
        </Typography>
        <Chip label={tickets.length - 1} size="small" />
      </Box>
      <Box>
        {tickets.map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            onClick={() => onTicketClick?.(ticket)}
          />
        ))}
      </Box>
      {onAddTicket && (
        <Box
          onClick={onAddTicket}
          sx={{
            border: '2px dashed #ccc',
            borderRadius: 1,
            p: 2,
            textAlign: 'center',
            cursor: 'pointer',
            color: '#999',
            '&:hover': { borderColor: '#1976d2', color: '#1976d2' }
          }}
        >
          <Typography variant="body2">+ Add Ticket</Typography>
        </Box>
      )}
    </Box>
  );
};
