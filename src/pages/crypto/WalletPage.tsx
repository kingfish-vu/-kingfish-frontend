import React from 'react';
import { Box, Typography } from '@mui/material';

const WalletPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Wallet
      </Typography>
      <Typography color="text.secondary">
        Crypto / Wallet
      </Typography>
    </Box>
  );
};

export default WalletPage;
