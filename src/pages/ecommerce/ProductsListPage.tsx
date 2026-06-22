import React from 'react';
import { Box, Typography } from '@mui/material';

const ProductsListPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Products List
      </Typography>
      <Typography color="text.secondary">
        E-commerce / Products List
      </Typography>
    </Box>
  );
};

export default ProductsListPage;
