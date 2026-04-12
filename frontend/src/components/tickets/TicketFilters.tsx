import { Stack, TextField, MenuItem, Button } from '@mui/material';
import type { Project, User } from '../../types';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../../utils/constants';

interface Filters {
  search: string;
  status: string;
  priority: string;
  project_id: string;
  assignee_id: string;
}

interface TicketFiltersProps {
  filters: Filters;
  projects: Project[];
  users: User[];
  onChange: (updated: Partial<Filters>) => void;
  onReset: () => void;
}

export default function TicketFilters({
  filters,
  projects,
  users,
  onChange,
  onReset,
}: TicketFiltersProps) {
  const hasActive =
    filters.status || filters.priority || filters.project_id || filters.assignee_id;

  return (
    <Stack direction="row" spacing={1.5} flexWrap="wrap" alignItems="center">
      <TextField
        size="small"
        select
        label="Status"
        value={filters.status}
        onChange={(e) => onChange({ status: e.target.value })}
        sx={{ minWidth: 130 }}
      >
        <MenuItem value="">All</MenuItem>
        {STATUS_OPTIONS.map((o) => (
          <MenuItem key={o.value} value={o.value}>
            {o.label}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        size="small"
        select
        label="Priority"
        value={filters.priority}
        onChange={(e) => onChange({ priority: e.target.value })}
        sx={{ minWidth: 130 }}
      >
        <MenuItem value="">All</MenuItem>
        {PRIORITY_OPTIONS.map((o) => (
          <MenuItem key={o.value} value={o.value}>
            {o.label}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        size="small"
        select
        label="Project"
        value={filters.project_id}
        onChange={(e) => onChange({ project_id: e.target.value })}
        sx={{ minWidth: 160 }}
      >
        <MenuItem value="">All projects</MenuItem>
        {projects.map((p) => (
          <MenuItem key={p.id} value={p.id}>
            {p.name}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        size="small"
        select
        label="Assignee"
        value={filters.assignee_id}
        onChange={(e) => onChange({ assignee_id: e.target.value })}
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="">Anyone</MenuItem>
        {users.map((u) => (
          <MenuItem key={u.id} value={u.id}>
            {u.name}
          </MenuItem>
        ))}
      </TextField>

      {hasActive && (
        <Button size="small" onClick={onReset} color="inherit">
          Clear filters
        </Button>
      )}
    </Stack>
  );
}
