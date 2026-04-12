import { Box, Grid, Card, CardContent, Typography, LinearProgress } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import PageHeader from '../components/common/PageHeader';
import TicketChart from '../components/dashboard/TicketChart';
import Loader from '../components/common/Loader';
import { dashboardService } from '../services/dashboardService';
import { getPriorityColor, getStatusColor } from '../utils/formatters';

export default function ReportsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['reports'],
    queryFn: dashboardService.getReports,
  });

  if (isLoading) return <Loader fullPage />;

  return (
    <Box p={3}>
      <PageHeader
        title="Reports"
        subtitle="Overview of ticket activity and team performance"
      />

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" fontWeight={700} mb={2}>
                Completion Rate
              </Typography>
              <Typography variant="h3" fontWeight={700} color="success.main">
                {data ? `${Math.round(data.completionRate)}%` : '—'}
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={1}>
                of tickets marked done
              </Typography>
              {data && (
                <LinearProgress
                  variant="determinate"
                  value={data.completionRate}
                  color="success"
                  sx={{ mt: 2, height: 8, borderRadius: 4 }}
                />
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" fontWeight={700} mb={2}>
                Ticket Breakdown
              </Typography>
              <TicketChart data={data} loading={isLoading} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" fontWeight={700} mb={2}>
                Status Distribution
              </Typography>
              {data?.statusBreakdown.map((item) => {
                const total = data.statusBreakdown.reduce((s, x) => s + x.count, 0);
                const pct = total > 0 ? (item.count / total) * 100 : 0;
                return (
                  <Box key={item.status} mb={1.5}>
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                      <Typography variant="body2">{item.status}</Typography>
                      <Typography variant="body2" fontWeight={600}>{item.count}</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={pct}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        '& .MuiLinearProgress-bar': {
                          bgcolor: getStatusColor(item.status),
                        },
                      }}
                    />
                  </Box>
                );
              })}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" fontWeight={700} mb={2}>
                Priority Distribution
              </Typography>
              {data?.priorityBreakdown.map((item) => {
                const total = data.priorityBreakdown.reduce((s, x) => s + x.count, 0);
                const pct = total > 0 ? (item.count / total) * 100 : 0;
                return (
                  <Box key={item.priority} mb={1.5}>
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                      <Typography variant="body2">{item.priority}</Typography>
                      <Typography variant="body2" fontWeight={600}>{item.count}</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={pct}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        '& .MuiLinearProgress-bar': {
                          bgcolor: getPriorityColor(item.priority),
                        },
                      }}
                    />
                  </Box>
                );
              })}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
