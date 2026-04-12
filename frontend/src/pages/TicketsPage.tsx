import { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Tooltip,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import TicketForm from '../components/tickets/TicketForm';
import TicketFilters from '../components/tickets/TicketFilters';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import { ticketService } from '../services/ticketService';
import { projectService } from '../services/projectService';
import { userService } from '../services/userService';
import { getPriorityColor, getStatusColor, getPriorityLabel, getStatusLabel, truncate } from '../utils/formatters';
import { timeAgo } from '../utils/dateUtils';
import { useAuthStore } from '../store/authStore';
import type { Ticket } from '../types';

interface Filters { search: string; status: string; priority: string; project_id: string; assignee_id: string; }
const defaultFilters: Filters = { search: '', status: '', priority: '', project_id: '', assignee_id: '' };

export default function TicketsPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState(defaultFilters);
  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Ticket | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Ticket | null>(null);

  const { data: tickets = [], isLoading } = useQuery({
    queryKey: ['tickets', filters],
    queryFn: () => ticketService.getAll(filters as unknown as Record<string, string>),
  });
  const { data: projects = [] } = useQuery({ queryKey: ['projects'], queryFn: projectService.getAll });
  const { data: users = [] } = useQuery({ queryKey: ['users'], queryFn: userService.getAll });

  const createMutation = useMutation({
    mutationFn: (data: Partial<Ticket>) => ticketService.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['tickets'] }); setCreateOpen(false); },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Ticket> }) => ticketService.update(id, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['tickets'] }); setEditTarget(null); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => ticketService.delete(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['tickets'] }); setDeleteTarget(null); },
  });

  const isAdmin = user?.role === 'admin';

  if (isLoading) return <Loader fullPage />;

  return (
    <Box p={3}>
      <PageHeader
        title="Tickets"
        subtitle={`${tickets.length} ticket${tickets.length !== 1 ? 's' : ''}`}
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setCreateOpen(true)}>
            New Ticket
          </Button>
        }
      />

      <Box mb={2}>
        <TicketFilters
          filters={filters}
          projects={projects}
          users={users}
          onChange={(f) => setFilters((prev) => ({ ...prev, ...f }))}
          onReset={() => setFilters(defaultFilters)}
        />
      </Box>

      {tickets.length === 0 ? (
        <EmptyState title="No tickets found" description="Try adjusting your filters or create a new ticket." />
      ) : (
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Project</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Priority</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Assignee</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Updated</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow key={ticket.id} hover>
                  <TableCell>
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                      onClick={() => navigate(`/tickets/${ticket.id}`)}
                    >
                      {truncate(ticket.title, 60)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {ticket.project_name ?? '—'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={getStatusLabel(ticket.status)}
                      size="small"
                      sx={{ bgcolor: getStatusColor(ticket.status), color: '#fff', fontSize: 11 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={getPriorityLabel(ticket.priority)}
                      size="small"
                      sx={{ bgcolor: getPriorityColor(ticket.priority), color: '#fff', fontSize: 11 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{ticket.assignee_name ?? 'Unassigned'}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" color="text.secondary">
                      {timeAgo(ticket.updated_at)}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="View">
                      <IconButton size="small" onClick={() => navigate(`/tickets/${ticket.id}`)}>
                        <OpenInNewIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton size="small" onClick={() => setEditTarget(ticket)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    {isAdmin && (
                      <Tooltip title="Delete">
                        <IconButton size="small" color="error" onClick={() => setDeleteTarget(ticket)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={createOpen} onClose={() => setCreateOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>New Ticket</DialogTitle>
        <DialogContent>
          <Box pt={1}>
            <TicketForm
              projects={projects}
              users={users}
              loading={createMutation.isPending}
              onSubmit={(data) => createMutation.mutateAsync(data)}
              onCancel={() => setCreateOpen(false)}
            />
          </Box>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editTarget} onClose={() => setEditTarget(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Ticket</DialogTitle>
        <DialogContent>
          <Box pt={1}>
            {editTarget && (
              <TicketForm
                initial={editTarget}
                projects={projects}
                users={users}
                loading={updateMutation.isPending}
                onSubmit={(data) => updateMutation.mutateAsync({ id: editTarget.id, data })}
                onCancel={() => setEditTarget(null)}
              />
            )}
          </Box>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Ticket"
        message={`Delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleteMutation.isPending}
        onConfirm={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  );
}
