import React from 'react';
import { Box, Typography } from '@mui/material';

const ProductsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Products
      </Typography>
      <Typography color="text.secondary">
        E-commerce / Products
      </Typography>
    </Box>
  );
};

export default ProductsPage;
