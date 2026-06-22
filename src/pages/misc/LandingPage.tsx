import React from 'react';
import { Box, Typography } from '@mui/material';

const LandingPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Landing
      </Typography>
      <Typography color="text.secondary">
        Pages / Landing
      </Typography>
    </Box>
  );
};

export default LandingPage;
