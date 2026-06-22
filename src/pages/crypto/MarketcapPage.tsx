import React from 'react';
import { Box, Typography } from '@mui/material';

const MarketcapPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Market Cap
      </Typography>
      <Typography color="text.secondary">
        Crypto / Market Cap
      </Typography>
    </Box>
  );
};

export default MarketcapPage;
