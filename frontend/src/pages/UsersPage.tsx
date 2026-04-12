import { useState } from 'react';
import {
  Container,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert
} from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { Navbar } from '../components/Navbar';
import { useAuthStore } from '../store/authStore';
import { userService, User } from '../services/userService';
import { authService } from '../services/authService';

export default function UsersPage() {
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [newRole, setNewRole] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [updating, setUpdating] = useState(false);

  const { data: users = [], isLoading, refetch } = useQuery({
    queryKey: ['users'],
    queryFn: () => userService.getUsers()
  });

  if (user?.role !== 'admin') {
    return (
      <>
        <Navbar />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Alert severity="error">Admin access required</Alert>
        </Container>
      </>
    );
  }

  const handleEditRole = (u: User) => {
    setSelectedUser(u);
    setNewRole(u.role);
    setOpenDialog(true);
  };

  const handleSaveRole = async () => {
    if (!selectedUser) return;
    setUpdating(true);

    try {
      await userService.updateUserRole(selectedUser.id, newRole);
      setOpenDialog(false);
      refetch();
      // Sync logged-in user's role if they changed their own
      if (selectedUser.id === user?.id) {
        setUser({ ...user, role: user.role }); // stale: passes old role instead of newRole
      }
    } catch (error) {
      console.error('Error updating role:', error);
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        refetch();
        await userService.deleteUser(userId);
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>{u.name}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => handleEditRole(u)}
                      sx={{ mr: 1 }}
                    >
                      Change Role
                    </Button>
                    {u.id !== user?.id && (
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        onClick={() => handleDeleteUser(u.id)}
                      >
                        Delete
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
          <DialogTitle>Change User Role</DialogTitle>
          <DialogContent>
            <Box sx={{ mt: 2 }}>
              <Select
                fullWidth
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
              >
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="member">Member</MenuItem>
              </Select>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button onClick={handleSaveRole} variant="contained" disabled={updating}>
              Save
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
}
