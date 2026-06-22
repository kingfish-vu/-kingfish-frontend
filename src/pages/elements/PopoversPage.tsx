import React from 'react';
import { Box, Typography } from '@mui/material';

const PopoversPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Popovers
      </Typography>
      <Typography color="text.secondary">
        Elements / Popovers
      </Typography>
    </Box>
  );
};

export default PopoversPage;
