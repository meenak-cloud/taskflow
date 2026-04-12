import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { UserAvatar } from './UserAvatar';

const navLinks = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Board', path: '/board/1' },
  { label: 'Tickets', path: '/tickets' },
  { label: 'Users', path: '/users' },
  { label: 'Settings', path: '/settings' },
];

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="sticky">
      <Toolbar>
        <Typography
          variant="h6"
          sx={{ cursor: 'pointer', fontWeight: 'bold', mr: 4 }}
          onClick={() => navigate('/dashboard')}
        >
          TaskFlow
        </Typography>

        <Box display="flex" gap={1} sx={{ flexGrow: 1 }}>
          {navLinks.map((link) => (
            <Button
              key={link.path}
              color="inherit"
              onClick={() => navigate(link.path)}
              sx={{
                fontWeight: location.pathname === link.path ? 'bold' : 'normal',
                borderBottom: location.pathname === link.path ? '2px solid white' : 'none',
                borderRadius: 0,
              }}
            >
              {link.label}
            </Button>
          ))}
        </Box>

        <Box display="flex" alignItems="center" gap={2}>
          {user && (
            <>
              <UserAvatar name={user.name} />
              <Typography variant="body2">{user.name}</Typography>
            </>
          )}
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
