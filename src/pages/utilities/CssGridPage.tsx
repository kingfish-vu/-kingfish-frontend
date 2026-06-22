import React from 'react';
import { Box, Typography } from '@mui/material';

const CssGridPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        CSS Grid
      </Typography>
      <Typography color="text.secondary">
        Utilities / CSS Grid
      </Typography>
    </Box>
  );
};

export default CssGridPage;
