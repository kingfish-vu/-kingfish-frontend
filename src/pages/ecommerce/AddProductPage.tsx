import React from 'react';
import { Box, Typography } from '@mui/material';

const AddProductPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Add Product
      </Typography>
      <Typography color="text.secondary">
        E-commerce / Add Product
      </Typography>
    </Box>
  );
};

export default AddProductPage;
