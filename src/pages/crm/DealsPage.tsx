import React from 'react';
import { Box, Typography } from '@mui/material';

const DealsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        CRM Deals
      </Typography>
      <Typography color="text.secondary">
        CRM / Deals
      </Typography>
    </Box>
  );
};

export default DealsPage;
