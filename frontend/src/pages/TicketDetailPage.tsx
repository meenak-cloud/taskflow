import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Divider,
  MenuItem,
  TextField,
  Stack,
  Skeleton,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import CommentList from '../components/tickets/CommentList';
import { ticketService } from '../services/ticketService';
import { commentService } from '../services/commentService';
import { userService } from '../services/userService';
import { useAuthStore } from '../store/authStore';
import { getPriorityColor, getStatusColor, getPriorityLabel, getStatusLabel } from '../utils/formatters';
import { formatDateTime } from '../utils/dateUtils';
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '../utils/constants';
import type { Comment } from '../types';

export default function TicketDetailPage() {
  const { id } = useParams<{ id: string }>();
  const ticketId = Number(id);
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);

  const { data: ticket, isLoading } = useQuery({
    queryKey: ['ticket', ticketId],
    queryFn: () => ticketService.getById(ticketId),
    enabled: !!ticketId,
  });

  const { data: comments = [] } = useQuery({
    queryKey: ['comments', ticketId],
    queryFn: () => commentService.getByTicket(ticketId),
    enabled: !!ticketId,
  });

  const { data: users = [] } = useQuery({
    queryKey: ['users'],
    queryFn: userService.getAll,
  });

  const updateMutation = useMutation({
    mutationFn: (data: Record<string, unknown>) => ticketService.update(ticketId, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['ticket', ticketId] }),
  });

  const addCommentMutation = useMutation({
    mutationFn: (content: string) => commentService.create(ticketId, content),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['comments', ticketId] }),
  });

  const deleteCommentMutation = useMutation({
    mutationFn: (commentId: number) => commentService.delete(ticketId, commentId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['comments', ticketId] }),
  });

  if (isLoading || !ticket) {
    return (
      <Box p={3}>
        <Skeleton height={40} width={200} />
        <Skeleton height={200} sx={{ mt: 2 }} />
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
        color="inherit"
      >
        Back
      </Button>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h5" fontWeight={700} mb={1}>
                {ticket.title}
              </Typography>
              <Stack direction="row" spacing={1} mb={2}>
                <Chip
                  label={getStatusLabel(ticket.status)}
                  size="small"
                  sx={{ bgcolor: getStatusColor(ticket.status), color: '#fff' }}
                />
                <Chip
                  label={getPriorityLabel(ticket.priority)}
                  size="small"
                  sx={{ bgcolor: getPriorityColor(ticket.priority), color: '#fff' }}
                />
              </Stack>
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                {ticket.description || <em>No description</em>}
              </Typography>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ mt: 2 }}>
            <CardContent>
              <CommentList
                comments={comments as Comment[]}
                currentUserId={user?.id ?? 0}
                isAdmin={user?.role === 'admin'}
                onAdd={(content) => addCommentMutation.mutateAsync(content)}
                onDelete={(cId) => deleteCommentMutation.mutateAsync(cId)}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card variant="outlined">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="subtitle1" fontWeight={600}>
                  Details
                </Typography>
                <Button size="small" onClick={() => setEditing((e) => !e)}>
                  {editing ? 'Done' : 'Edit'}
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Stack spacing={2}>
                <Box>
                  <Typography variant="caption" color="text.secondary">Status</Typography>
                  {editing ? (
                    <TextField
                      select
                      fullWidth
                      size="small"
                      value={ticket.status}
                      onChange={(e) => updateMutation.mutate({ status: e.target.value })}
                      sx={{ mt: 0.5 }}
                    >
                      {STATUS_OPTIONS.map((o) => (
                        <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
                      ))}
                    </TextField>
                  ) : (
                    <Typography variant="body2">{getStatusLabel(ticket.status)}</Typography>
                  )}
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Priority</Typography>
                  {editing ? (
                    <TextField
                      select
                      fullWidth
                      size="small"
                      value={ticket.priority}
                      onChange={(e) => updateMutation.mutate({ priority: e.target.value })}
                      sx={{ mt: 0.5 }}
                    >
                      {PRIORITY_OPTIONS.map((o) => (
                        <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
                      ))}
                    </TextField>
                  ) : (
                    <Typography variant="body2">{getPriorityLabel(ticket.priority)}</Typography>
                  )}
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Assignee</Typography>
                  {editing ? (
                    <TextField
                      select
                      fullWidth
                      size="small"
                      value={ticket.assignee_id ?? ''}
                      onChange={(e) =>
                        updateMutation.mutate({ assignee_id: e.target.value || null })
                      }
                      sx={{ mt: 0.5 }}
                    >
                      <MenuItem value="">Unassigned</MenuItem>
                      {users.map((u) => (
                        <MenuItem key={u.id} value={u.id}>{u.name}</MenuItem>
                      ))}
                    </TextField>
                  ) : (
                    <Typography variant="body2">{ticket.assignee_name ?? 'Unassigned'}</Typography>
                  )}
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Project</Typography>
                  <Typography variant="body2">{ticket.project_name ?? `#${ticket.project_id}`}</Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Created</Typography>
                  <Typography variant="body2">{formatDateTime(ticket.created_at)}</Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Last updated</Typography>
                  <Typography variant="body2">{formatDateTime(ticket.updated_at)}</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
