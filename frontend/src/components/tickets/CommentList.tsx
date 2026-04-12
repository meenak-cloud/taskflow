import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Avatar,
  Typography,
  Divider,
  IconButton,
  Stack,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Comment } from '../../types';
import { timeAgo } from '../../utils/dateUtils';
import { initials } from '../../utils/formatters';

interface CommentListProps {
  comments: Comment[];
  currentUserId: number;
  isAdmin?: boolean;
  onAdd: (content: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export default function CommentList({
  comments,
  currentUserId,
  isAdmin = false,
  onAdd,
  onDelete,
}: CommentListProps) {
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    try {
      await onAdd(text.trim());
      setText('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      <Typography variant="subtitle1" fontWeight={600} mb={2}>
        Comments ({comments.length})
      </Typography>

      <Box component="form" onSubmit={handleSubmit} mb={3}>
        <TextField
          fullWidth
          multiline
          minRows={2}
          placeholder="Add a comment…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          inputProps={{ maxLength: 2000 }}
        />
        <Stack direction="row" justifyContent="flex-end" mt={1}>
          <Button
            type="submit"
            variant="contained"
            size="small"
            disabled={!text.trim() || submitting}
          >
            {submitting ? 'Posting…' : 'Comment'}
          </Button>
        </Stack>
      </Box>

      <Stack spacing={2} divider={<Divider />}>
        {comments.map((c) => (
          <Box key={c.id} display="flex" gap={1.5}>
            <Avatar sx={{ width: 34, height: 34, fontSize: 13, mt: 0.5 }}>
              {initials(c.author_name)}
            </Avatar>
            <Box flex={1}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="body2" fontWeight={600} component="span">
                    {c.author_name}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    component="span"
                    ml={1}
                  >
                    {timeAgo(c.created_at)}
                  </Typography>
                </Box>
                {(c.author_id === currentUserId || isAdmin) && (
                  <IconButton
                    size="small"
                    onClick={() => onDelete(c.id)}
                    aria-label="delete comment"
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                )}
              </Box>
              <Typography variant="body2" mt={0.5} sx={{ whiteSpace: 'pre-wrap' }}>
                {c.content}
              </Typography>
            </Box>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
