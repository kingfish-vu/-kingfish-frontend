import React from 'react';
import { Box, Typography } from '@mui/material';

const PricingPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Pricing
      </Typography>
      <Typography color="text.secondary">
        Pages / Pricing
      </Typography>
    </Box>
  );
};

export default PricingPage;
