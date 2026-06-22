import React from 'react';
import { Box, Typography } from '@mui/material';

const GoogleMapsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Google Maps
      </Typography>
      <Typography color="text.secondary">
        Maps / Google
      </Typography>
    </Box>
  );
};

export default GoogleMapsPage;
