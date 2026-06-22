import React from 'react';
import { Box, Typography } from '@mui/material';

const OrdersPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Orders
      </Typography>
      <Typography color="text.secondary">
        E-commerce / Orders
      </Typography>
    </Box>
  );
};

export default OrdersPage;
