import React from 'react';
import { Box, Typography } from '@mui/material';

const BuySellPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Buy & Sell
      </Typography>
      <Typography color="text.secondary">
        Crypto / Buy Sell
      </Typography>
    </Box>
  );
};

export default BuySellPage;
