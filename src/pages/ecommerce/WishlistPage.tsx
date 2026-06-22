import React from 'react';
import { Box, Typography } from '@mui/material';

const WishlistPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Wishlist
      </Typography>
      <Typography color="text.secondary">
        E-commerce / Wishlist
      </Typography>
    </Box>
  );
};

export default WishlistPage;
