import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress
} from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { Navbar } from '../components/Navbar';
import { KanbanColumn } from '../components/KanbanColumn';
import { ticketService, Ticket } from '../services/ticketService';

export default function BoardPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const [openDialog, setOpenDialog] = useState(false);
  const [newTicket, setNewTicket] = useState({ title: '', description: '' });
  const [creating, setCreating] = useState(false);

  const { data: tickets = [], isLoading, refetch } = useQuery({
    queryKey: ['tickets', projectId],
    queryFn: () => ticketService.getTickets(parseInt(projectId!))
  });

  const todoTickets = tickets.filter((t) => t.status === 'todo');
  const inProgressTickets = tickets.filter((t) => t.status === 'in-progress');
  const doneTickets = tickets.filter((t) => t.status === 'done');

  const handleAddTicket = async () => {
    if (!newTicket.title) return;
    setCreating(true);

    try {
      await ticketService.createTicket({
        ...newTicket,
        project_id: parseInt(projectId!),
        status: 'todo'
      });
      refetch();
      setNewTicket({ title: '', description: '' });
      setOpenDialog(false);
    } catch (error) {
      console.error('Error creating ticket:', error);
    } finally {
      setCreating(false);
    }
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" gap={3} sx={{ overflowX: 'auto' }}>
          <KanbanColumn
            title="Todo"
            tickets={todoTickets}
            onAddTicket={() => setOpenDialog(true)}
          />
          <KanbanColumn title="In Progress" tickets={inProgressTickets} />
          <KanbanColumn title="Done" tickets={doneTickets} />
        </Box>

        <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
          <DialogTitle>Add New Ticket</DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Title"
              fullWidth
              value={newTicket.title}
              onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
              sx={{ mt: 2 }}
            />
            <TextField
              margin="dense"
              label="Description"
              fullWidth
              multiline
              rows={4}
              value={newTicket.description}
              onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button onClick={handleAddTicket} variant="contained" disabled={creating}>
              Create
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
}
