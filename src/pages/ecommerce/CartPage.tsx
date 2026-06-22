import React from 'react';
import { Box, Typography } from '@mui/material';

const CartPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Shopping Cart
      </Typography>
      <Typography color="text.secondary">
        E-commerce / Cart
      </Typography>
    </Box>
  );
};

export default CartPage;
