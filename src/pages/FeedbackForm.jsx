import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Rating, Alert } from '@mui/material';

export default function FeedbackForm() {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setMessage('');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 3, maxWidth: 420 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, color: '#7A1C24', mb: 1 }}>
        Devotee Feedback
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
        Share your experience and blessings with us.
      </Typography>

      {submitted && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSubmitted(false)}>
          Thank you for your valuable feedback!
        </Alert>
      )}

      <Box sx={{ mb: 2 }}>
        <Typography component="legend" variant="body2" sx={{ mb: 0.5, fontWeight: 600 }}>
          Rating
        </Typography>
        <Rating
          value={rating}
          onChange={(_, newValue) => setRating(newValue || 5)}
          sx={{ color: '#D4AF37' }}
        />
      </Box>

      <TextField
        fullWidth
        label="Your Name"
        size="small"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Your Feedback"
        multiline
        rows={3}
        size="small"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        sx={{ mb: 2 }}
      />

      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{
          bgcolor: '#7A1C24',
          color: '#fff',
          fontWeight: 600,
          borderRadius: '999px',
          '&:hover': { bgcolor: '#5e141b' },
        }}
      >
        Submit Feedback
      </Button>
    </Box>
  );
}
