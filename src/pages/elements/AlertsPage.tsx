import React from 'react';
import { Box, Typography } from '@mui/material';

const AlertsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Alerts
      </Typography>
      <Typography color="text.secondary">
        Elements / Alerts
      </Typography>
    </Box>
  );
};

export default AlertsPage;
