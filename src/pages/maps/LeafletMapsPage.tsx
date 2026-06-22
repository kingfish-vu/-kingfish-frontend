import React from 'react';
import { Box, Typography } from '@mui/material';

const LeafletMapsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Leaflet Maps
      </Typography>
      <Typography color="text.secondary">
        Maps / Leaflet
      </Typography>
    </Box>
  );
};

export default LeafletMapsPage;
