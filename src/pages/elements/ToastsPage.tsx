import React from 'react';
import { Box, Typography } from '@mui/material';

const ToastsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Toasts
      </Typography>
      <Typography color="text.secondary">
        Elements / Toasts
      </Typography>
    </Box>
  );
};

export default ToastsPage;
