import React from 'react';
import { Box, Typography } from '@mui/material';

const TimelinePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Timeline
      </Typography>
      <Typography color="text.secondary">
        Pages / Timeline
      </Typography>
    </Box>
  );
};

export default TimelinePage;
