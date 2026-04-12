import { useState } from 'react';
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Alert,
  Stack,
} from '@mui/material';
import type { Ticket, Project, User } from '../../types';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../../utils/constants';
import { validateTicketForm } from '../../utils/validators';

interface TicketFormProps {
  initial?: Partial<Ticket>;
  projects: Project[];
  users: User[];
  loading?: boolean;
  onSubmit: (data: Partial<Ticket>) => Promise<void>;
  onCancel: () => void;
}

export default function TicketForm({
  initial = {},
  projects,
  users,
  loading = false,
  onSubmit,
  onCancel,
}: TicketFormProps) {
  const [form, setForm] = useState({
    title: initial.title ?? '',
    description: initial.description ?? '',
    priority: initial.priority ?? 'MEDIUM',
    status: initial.status ?? 'todo',
    project_id: initial.project_id ?? '',
    assignee_id: initial.assignee_id ?? '',
  });
  const [error, setError] = useState('');

  const set = (field: string, value: unknown) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const errs = validateTicketForm({
      title: form.title,
      description: form.description,
      priority: form.priority,
      project_id: form.project_id,
    });
    if (errs.length) {
      setError(errs[0].message);
      return;
    }
    try {
      await onSubmit({
        ...form,
        project_id: Number(form.project_id) || undefined,
        assignee_id: form.assignee_id ? Number(form.assignee_id) : null,
      });
    } catch (err: any) {
      setError(err.response?.data?.error ?? 'Failed to save ticket');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Stack spacing={2}>
        <TextField
          label="Title"
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          required
          fullWidth
          inputProps={{ maxLength: 120 }}
        />
        <TextField
          label="Description"
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          fullWidth
          multiline
          rows={3}
        />
        <TextField
          select
          label="Project"
          value={form.project_id}
          onChange={(e) => set('project_id', e.target.value)}
          required
          fullWidth
        >
          {projects.map((p) => (
            <MenuItem key={p.id} value={p.id}>
              {p.name}
            </MenuItem>
          ))}
        </TextField>
        <Stack direction="row" spacing={2}>
          <TextField
            select
            label="Priority"
            value={form.priority}
            onChange={(e) => set('priority', e.target.value)}
            fullWidth
          >
            {PRIORITY_OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Status"
            value={form.status}
            onChange={(e) => set('status', e.target.value)}
            fullWidth
          >
            {STATUS_OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
        <TextField
          select
          label="Assignee"
          value={form.assignee_id}
          onChange={(e) => set('assignee_id', e.target.value)}
          fullWidth
        >
          <MenuItem value="">Unassigned</MenuItem>
          {users.map((u) => (
            <MenuItem key={u.id} value={u.id}>
              {u.name}
            </MenuItem>
          ))}
        </TextField>
        <Stack direction="row" justifyContent="flex-end" spacing={1} pt={1}>
          <Button onClick={onCancel} disabled={loading}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Saving…' : 'Save'}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
