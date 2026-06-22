import React from 'react';
import { Box, Typography } from '@mui/material';

const VectorMapsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Vector Maps
      </Typography>
      <Typography color="text.secondary">
        Maps / Vector
      </Typography>
    </Box>
  );
};

export default VectorMapsPage;
