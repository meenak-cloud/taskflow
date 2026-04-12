import { Box, Typography, Skeleton } from '@mui/material';
import type { ReportData } from '../../types';
import { getPriorityColor, getStatusColor } from '../../utils/formatters';

interface TicketChartProps {
  data: ReportData | undefined;
  loading?: boolean;
}

function SimpleBar({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <Box mb={1.5}>
      <Box display="flex" justifyContent="space-between" mb={0.5}>
        <Typography variant="caption">{label}</Typography>
        <Typography variant="caption" fontWeight={600}>
          {value}
        </Typography>
      </Box>
      <Box sx={{ bgcolor: 'action.hover', borderRadius: 1, height: 8, overflow: 'hidden' }}>
        <Box
          sx={{
            width: `${pct}%`,
            bgcolor: color,
            height: '100%',
            borderRadius: 1,
            transition: 'width 0.4s ease',
          }}
        />
      </Box>
    </Box>
  );
}

export default function TicketChart({ data, loading = false }: TicketChartProps) {
  if (loading) {
    return (
      <Box>
        {Array.from({ length: 3 }).map((_, i) => (
          <Box key={i} mb={1.5}>
            <Skeleton height={10} />
          </Box>
        ))}
      </Box>
    );
  }

  if (!data) return null;

  const statusMax = Math.max(...data.statusBreakdown.map((s) => s.count), 1);
  const priorityMax = Math.max(...data.priorityBreakdown.map((p) => p.count), 1);

  return (
    <Box>
      <Typography variant="subtitle2" fontWeight={600} mb={1}>
        By Status
      </Typography>
      {data.statusBreakdown.map((item) => (
        <SimpleBar
          key={item.status}
          label={item.status}
          value={item.count}
          max={statusMax}
          color={getStatusColor(item.status)}
        />
      ))}

      <Typography variant="subtitle2" fontWeight={600} mt={3} mb={1}>
        By Priority
      </Typography>
      {data.priorityBreakdown.map((item) => (
        <SimpleBar
          key={item.priority}
          label={item.priority}
          value={item.count}
          max={priorityMax}
          color={getPriorityColor(item.priority)}
        />
      ))}
    </Box>
  );
}
