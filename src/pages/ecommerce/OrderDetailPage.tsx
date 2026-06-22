import React from 'react';
import { Box, Typography } from '@mui/material';

const OrderDetailPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Order Detail
      </Typography>
      <Typography color="text.secondary">
        E-commerce / Order Detail
      </Typography>
    </Box>
  );
};

export default OrderDetailPage;
