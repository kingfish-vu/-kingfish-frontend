import React from 'react';
import { Box, Typography } from '@mui/material';

const RatingsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Ratings
      </Typography>
      <Typography color="text.secondary">
        Elements / Ratings
      </Typography>
    </Box>
  );
};

export default RatingsPage;
