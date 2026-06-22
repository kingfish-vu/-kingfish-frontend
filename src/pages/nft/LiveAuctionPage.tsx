import React from 'react';
import { Box, Typography } from '@mui/material';

const LiveAuctionPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Live Auction
      </Typography>
      <Typography color="text.secondary">
        NFT / Live Auction
      </Typography>
    </Box>
  );
};

export default LiveAuctionPage;
