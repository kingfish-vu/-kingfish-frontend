import React from 'react';
import { Box, Typography } from '@mui/material';

const EditProductPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Edit Product
      </Typography>
      <Typography color="text.secondary">
        E-commerce / Edit Product
      </Typography>
    </Box>
  );
};

export default EditProductPage;
