import { useState } from 'react';
import { Box, TextField, Button, Alert, Stack } from '@mui/material';
import type { Project } from '../../types';
import { validateProjectForm } from '../../utils/validators';

interface ProjectFormProps {
  initial?: Partial<Project>;
  loading?: boolean;
  onSubmit: (data: Partial<Project>) => Promise<void>;
  onCancel: () => void;
}

export default function ProjectForm({
  initial = {},
  loading = false,
  onSubmit,
  onCancel,
}: ProjectFormProps) {
  const [name, setName] = useState(initial.name ?? '');
  const [description, setDescription] = useState(initial.description ?? '');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const errs = validateProjectForm({ name, description });
    if (errs.length) {
      setError(errs[0].message);
      return;
    }
    try {
      await onSubmit({ name, description });
    } catch (err: any) {
      setError(err.response?.data?.error ?? 'Failed to save project');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Stack spacing={2}>
        <TextField
          label="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          fullWidth
          inputProps={{ maxLength: 80 }}
        />
        <TextField
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          fullWidth
          multiline
          rows={3}
          inputProps={{ maxLength: 1000 }}
        />
        <Stack direction="row" justifyContent="flex-end" spacing={1}>
          <Button onClick={onCancel} disabled={loading}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Saving…' : 'Save'}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
