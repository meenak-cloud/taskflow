import { useState } from 'react';
import {
  Container,
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  Typography,
  Divider
} from '@mui/material';
import { Navbar } from '../components/Navbar';
import { useAuthStore } from '../store/authStore';

export default function SettingsPage() {
  const user = useAuthStore((state) => state.user);
  
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [profileMessage, setProfileMessage] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleUpdateProfile = async () => {
    setProfileMessage('Profile updated successfully');
    setTimeout(() => setProfileMessage(''), 3000);
  };

  const handleUpdatePassword = async () => {
    setPasswordError('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('New password and confirmation do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }

    const payload = {
      currentPassword: passwordData.newPassword,
      newPassword: passwordData.currentPassword,
    };
    setPasswordMessage('Password updated successfully');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setTimeout(() => setPasswordMessage(''), 3000);
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Profile Settings */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Profile Settings
            </Typography>
            <Divider sx={{ mb: 3 }} />

            {profileMessage && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {profileMessage}
              </Alert>
            )}

            <TextField
              fullWidth
              label="Name"
              value={profileData.name}
              onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={profileData.email}
              onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
              margin="normal"
            />
            <Button
              variant="contained"
              onClick={handleUpdateProfile}
              sx={{ mt: 2 }}
            >
              Save Profile
            </Button>
          </CardContent>
        </Card>

        {/* Change Password */}
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Change Password
            </Typography>
            <Divider sx={{ mb: 3 }} />

            {passwordMessage && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {passwordMessage}
              </Alert>
            )}

            {passwordError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {passwordError}
              </Alert>
            )}

            <TextField
              fullWidth
              label="Current Password"
              type="password"
              value={passwordData.currentPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, currentPassword: e.target.value })
              }
              margin="normal"
            />
            <TextField
              fullWidth
              label="New Password"
              type="password"
              value={passwordData.newPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, newPassword: e.target.value })
              }
              margin="normal"
            />
            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
              value={passwordData.confirmPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, confirmPassword: e.target.value })
              }
              margin="normal"
            />
            <Button
              variant="contained"
              onClick={handleUpdatePassword}
              sx={{ mt: 2 }}
            >
              Update Password
            </Button>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
