import React from 'react';
import { Box, Typography } from '@mui/material';

const WidgetsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Widgets
      </Typography>
      <Typography color="text.secondary">
        Pages / Widgets
      </Typography>
    </Box>
  );
};

export default WidgetsPage;
