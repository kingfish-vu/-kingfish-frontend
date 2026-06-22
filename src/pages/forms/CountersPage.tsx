import React from 'react';
import { Box, Typography } from '@mui/material';

const CountersPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Counters
      </Typography>
      <Typography color="text.secondary">
        Forms / Counters
      </Typography>
    </Box>
  );
};

export default CountersPage;
