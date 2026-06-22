import React from 'react';
import { Box, Typography } from '@mui/material';

const SpinnersPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Spinners
      </Typography>
      <Typography color="text.secondary">
        Elements / Spinners
      </Typography>
    </Box>
  );
};

export default SpinnersPage;
