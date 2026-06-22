import React from 'react';
import { Box, Typography } from '@mui/material';

const EchartsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        ECharts
      </Typography>
      <Typography color="text.secondary">
        Charts / ECharts
      </Typography>
    </Box>
  );
};

export default EchartsPage;
