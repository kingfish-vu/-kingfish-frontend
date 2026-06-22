import React from 'react';
import { Box, Typography } from '@mui/material';

const CardsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Cards
      </Typography>
      <Typography color="text.secondary">
        Elements / Cards
      </Typography>
    </Box>
  );
};

export default CardsPage;
