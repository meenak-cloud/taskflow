import { Box, CircularProgress, Typography } from '@mui/material';

interface LoaderProps {
  message?: string;
  size?: number;
  fullPage?: boolean;
}

export default function Loader({ message, size = 40, fullPage = false }: LoaderProps) {
  const content = (
    <Box display="flex" flexDirection="column" alignItems="center" gap={2} p={4}>
      <CircularProgress size={size} />
      {message && (
        <Typography variant="body2" color="text.secondary">
          {message}
        </Typography>
      )}
    </Box>
  );

  if (fullPage) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        {content}
      </Box>
    );
  }

  return content;
}
