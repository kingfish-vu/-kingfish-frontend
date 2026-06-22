import React from 'react';
import { Box, Typography } from '@mui/material';

const ChartjsChartsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Chart.js Charts
      </Typography>
      <Typography color="text.secondary">
        Charts / Chart.js
      </Typography>
    </Box>
  );
};

export default ChartjsChartsPage;
