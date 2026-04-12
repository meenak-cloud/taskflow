import { Container, Box, Grid, Card, CardContent, Typography, CircularProgress } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { Navbar } from '../components/Navbar';
import { StatusBadge } from '../components/StatusBadge';
import api from '../services/api';

interface StatCard {
  title: string;
  value: number;
  color: string;
}

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const ticketsRes = await api.get('/tickets?project_id=1');
      const usersRes = await api.get('/users');
      
      const allTickets = ticketsRes.data;
      const openTickets = allTickets.filter((t: any) => t.status !== 'done').length;

      return {
        totalTickets: allTickets.length,
        openTickets,
        teamMembers: usersRes.data.length
      };
    }
  });

  const { data: recentTickets = [], isLoading: ticketsLoading } = useQuery({
    queryKey: ['recent-tickets'],
    queryFn: async () => {
      const res = await api.get('/tickets?project_id=1');
      return res.data.slice(0, 5);
    }
  });

  const statCards: StatCard[] = [
    {
      title: 'Total Tickets',
      value: stats?.totalTickets || 0,
      color: '#1976d2'
    },
    {
      title: 'Open Tickets',
      value: stats?.openTickets || 0,
      color: '#ff9800'
    },
    {
      title: 'Team Members',
      value: stats?.teamMembers || 0,
      color: '#4caf50'
    }
  ];

  const isLoading = statsLoading || ticketsLoading;

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {isLoading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {statCards.map((card) => (
                <Grid item xs={12} sm={6} md={4} key={card.title}>
                  <Card>
                    <CardContent>
                      <Typography color="textSecondary" gutterBottom>
                        {card.title}
                      </Typography>
                      <Typography
                        variant="h4"
                        fontWeight="bold"
                        sx={{ color: card.color }}
                      >
                        {card.value}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" mb={2}>
                  Recent Tickets
                </Typography>
                {recentTickets.length > 0 ? (
                  <Box>
                    {recentTickets.map((ticket: any) => (
                      <Box
                        key={ticket.id}
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{
                          py: 1.5,
                          borderBottom: '1px solid #eee',
                          '&:last-child': { borderBottom: 'none' }
                        }}
                      >
                        <Typography variant="body2">{ticket.title}</Typography>
                        <StatusBadge status={ticket.status} />
                      </Box>
                    ))}
                  </Box>
                ) : (
                  <Typography color="textSecondary">No tickets yet</Typography>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </Container>
    </>
  );
}
