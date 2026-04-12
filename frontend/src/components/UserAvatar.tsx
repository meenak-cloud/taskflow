import { Avatar, Box, Typography } from '@mui/material';

interface UserAvatarProps {
  name: string;
  size?: 'small' | 'medium' | 'large';
}

export const UserAvatar = ({ name, size = 'medium' }: UserAvatarProps) => {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const sizeMap = {
    small: 32,
    medium: 40,
    large: 56
  };

  return (
    <Avatar
      sx={{
        width: sizeMap[size],
        height: sizeMap[size],
        backgroundColor: '#1976d2',
        fontWeight: 'bold'
      }}
    >
      {initials}
    </Avatar>
  );
};
