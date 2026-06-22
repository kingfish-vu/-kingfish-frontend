import React from 'react';
import { Box, Typography } from '@mui/material';

const ExchangePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Exchange
      </Typography>
      <Typography color="text.secondary">
        Crypto / Exchange
      </Typography>
    </Box>
  );
};

export default ExchangePage;
