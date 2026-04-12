import { Snackbar, Alert, Stack } from '@mui/material';
import { useUIStore } from '../../store/uiStore';
import { TOAST_DURATION } from '../../utils/constants';

export default function ToastProvider() {
  const { toasts, removeToast } = useUIStore();

  return (
    <Stack
      spacing={1}
      sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 2000 }}
    >
      {toasts.map((toast) => (
        <Snackbar
          key={toast.id}
          open
          autoHideDuration={TOAST_DURATION}
          onClose={() => removeToast(toast.id)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            severity={toast.severity}
            onClose={() => removeToast(toast.id)}
            variant="filled"
            sx={{ minWidth: 280 }}
          >
            {toast.message}
          </Alert>
        </Snackbar>
      ))}
    </Stack>
  );
}
