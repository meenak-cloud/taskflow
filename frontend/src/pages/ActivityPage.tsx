import { Box, Card, CardContent, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import PageHeader from '../components/common/PageHeader';
import RecentActivity from '../components/dashboard/RecentActivity';
import { dashboardService } from '../services/dashboardService';

export default function ActivityPage() {
  const { data: activities = [], isLoading } = useQuery({
    queryKey: ['activity', { limit: 50 }],
    queryFn: () => dashboardService.getRecentActivity(50),
  });

  return (
    <Box p={3}>
      <PageHeader
        title="Activity Feed"
        subtitle="Latest actions across all projects and tickets"
      />
      <Card variant="outlined">
        <CardContent>
          {activities.length === 0 && !isLoading ? (
            <Typography variant="body2" color="text.secondary" textAlign="center" py={4}>
              No activity recorded yet.
            </Typography>
          ) : (
            <RecentActivity activities={activities} loading={isLoading} />
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
