import React from 'react';
import { Box, Typography } from '@mui/material';

const ProductDetailPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Product Detail
      </Typography>
      <Typography color="text.secondary">
        E-commerce / Product Detail
      </Typography>
    </Box>
  );
};

export default ProductDetailPage;
