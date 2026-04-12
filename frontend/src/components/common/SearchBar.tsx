import { useState } from 'react';
import {
  InputBase,
  Paper,
  IconButton,
  CircularProgress,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

interface SearchBarProps {
  placeholder?: string;
  value: string;
  loading?: boolean;
  onChange: (value: string) => void;
  onClear?: () => void;
}

export default function SearchBar({
  placeholder = 'Search…',
  value,
  loading = false,
  onChange,
  onClear,
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);

  const handleClear = () => {
    onChange('');
    onClear?.();
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        display: 'flex',
        alignItems: 'center',
        px: 1.5,
        py: 0.5,
        borderRadius: 2,
        borderColor: focused ? 'primary.main' : undefined,
        transition: 'border-color 0.2s',
      }}
    >
      <SearchIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} />
      <InputBase
        fullWidth
        value={value}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        inputProps={{ 'aria-label': placeholder }}
      />
      {loading && <CircularProgress size={16} sx={{ mx: 0.5 }} />}
      {!loading && value && (
        <IconButton size="small" onClick={handleClear} aria-label="clear search">
          <ClearIcon fontSize="small" />
        </IconButton>
      )}
    </Paper>
  );
}
