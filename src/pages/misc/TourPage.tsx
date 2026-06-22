import React from 'react';
import { Box, Typography } from '@mui/material';

const TourPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Tour
      </Typography>
      <Typography color="text.secondary">
        Pages / Tour
      </Typography>
    </Box>
  );
};

export default TourPage;
