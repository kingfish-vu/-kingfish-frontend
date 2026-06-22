import React from 'react';
import { Box, Typography } from '@mui/material';

const CheckoutPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Checkout
      </Typography>
      <Typography color="text.secondary">
        E-commerce / Checkout
      </Typography>
    </Box>
  );
};

export default CheckoutPage;
