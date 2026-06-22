import React from 'react';
import { Box, Typography } from '@mui/material';

const MarketplacePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        NFT Marketplace
      </Typography>
      <Typography color="text.secondary">
        NFT / Marketplace
      </Typography>
    </Box>
  );
};

export default MarketplacePage;
