import React from 'react';
import { Box, Typography } from '@mui/material';

const BordersPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Borders
      </Typography>
      <Typography color="text.secondary">
        Utilities / Borders
      </Typography>
    </Box>
  );
};

export default BordersPage;
