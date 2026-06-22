import React from 'react';
import { Box, Typography } from '@mui/material';

const ProgressPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Progress
      </Typography>
      <Typography color="text.secondary">
        Elements / Progress
      </Typography>
    </Box>
  );
};

export default ProgressPage;
