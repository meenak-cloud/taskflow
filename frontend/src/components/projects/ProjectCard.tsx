import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Box,
  Chip,
  Button,
  Tooltip,
  Avatar,
} from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import type { Project } from '../../types';
import { formatDate } from '../../utils/dateUtils';
import { truncate, pluralize } from '../../utils/formatters';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  onEdit?: (project: Project) => void;
  onDelete?: (project: Project) => void;
  canEdit?: boolean;
}

export default function ProjectCard({
  project,
  onOpen,
  onEdit,
  onDelete,
  canEdit = false,
}: ProjectCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'box-shadow 0.2s',
        '&:hover': { boxShadow: 4 },
      }}
    >
      <CardContent sx={{ flex: 1 }}>
        <Box display="flex" alignItems="center" gap={1.5} mb={1.5}>
          <Avatar sx={{ bgcolor: 'primary.light', width: 40, height: 40 }}>
            <FolderIcon fontSize="small" />
          </Avatar>
          <Box>
            <Typography variant="subtitle1" fontWeight={700} lineHeight={1.2}>
              {project.name}
            </Typography>
            {project.owner_name && (
              <Typography variant="caption" color="text.secondary">
                by {project.owner_name}
              </Typography>
            )}
          </Box>
        </Box>

        <Typography variant="body2" color="text.secondary" mb={2}>
          {truncate(project.description || 'No description provided.', 100)}
        </Typography>

        <Box display="flex" gap={1} flexWrap="wrap">
          {project.ticket_count !== undefined && (
            <Tooltip title="Open tickets">
              <Chip
                size="small"
                label={pluralize(project.ticket_count, 'ticket')}
                variant="outlined"
              />
            </Tooltip>
          )}
          <Chip
            size="small"
            label={formatDate(project.created_at)}
            variant="outlined"
            color="default"
          />
        </Box>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button size="small" variant="contained" onClick={() => onOpen(project)}>
          Open
        </Button>
        {canEdit && onEdit && (
          <Button size="small" onClick={() => onEdit(project)}>
            Edit
          </Button>
        )}
        {canEdit && onDelete && (
          <Button size="small" color="error" onClick={() => onDelete(project)}>
            Delete
          </Button>
        )}
      </CardActions>
    </Card>
  );
}
