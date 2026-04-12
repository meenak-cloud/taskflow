import {
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Typography,
  Chip,
  Box,
  Skeleton,
} from '@mui/material';
import type { ActivityLog } from '../../types';
import { timeAgo } from '../../utils/dateUtils';
import { initials } from '../../utils/formatters';

interface RecentActivityProps {
  activities: ActivityLog[];
  loading?: boolean;
}

const ACTION_COLORS: Record<string, string> = {
  created: '#388e3c',
  updated: '#1976d2',
  deleted: '#d32f2f',
  assigned: '#7b1fa2',
  commented: '#f57c00',
};

export default function RecentActivity({ activities, loading = false }: RecentActivityProps) {
  if (loading) {
    return (
      <List disablePadding>
        {Array.from({ length: 5 }).map((_, i) => (
          <ListItem key={i} alignItems="flex-start" sx={{ px: 0 }}>
            <ListItemAvatar>
              <Skeleton variant="circular" width={40} height={40} />
            </ListItemAvatar>
            <ListItemText
              primary={<Skeleton width="60%" />}
              secondary={<Skeleton width="40%" />}
            />
          </ListItem>
        ))}
      </List>
    );
  }

  if (!activities.length) {
    return (
      <Typography variant="body2" color="text.secondary" py={2} textAlign="center">
        No recent activity
      </Typography>
    );
  }

  return (
    <List disablePadding>
      {activities.map((log) => (
        <ListItem key={log.id} alignItems="flex-start" sx={{ px: 0 }}>
          <ListItemAvatar>
            <Avatar sx={{ width: 36, height: 36, fontSize: 13 }}>
              {initials(log.user_name)}
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
                <Typography variant="body2" fontWeight={500}>
                  {log.user_name}
                </Typography>
                <Chip
                  label={log.action}
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: 10,
                    bgcolor: ACTION_COLORS[log.action] ?? '#757575',
                    color: '#fff',
                  }}
                />
                <Typography variant="body2" color="text.secondary" noWrap>
                  {log.entity_title}
                </Typography>
              </Box>
            }
            secondary={
              <Typography variant="caption" color="text.secondary">
                {timeAgo(log.created_at)}
              </Typography>
            }
          />
        </ListItem>
      ))}
    </List>
  );
}
