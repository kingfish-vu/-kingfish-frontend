import React from 'react';
import { Box, Typography } from '@mui/material';

const SweetAlertsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Sweet Alerts
      </Typography>
      <Typography color="text.secondary">
        Pages / Sweet Alerts
      </Typography>
    </Box>
  );
};

export default SweetAlertsPage;
