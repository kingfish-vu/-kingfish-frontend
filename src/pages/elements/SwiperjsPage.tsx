import React from 'react';
import { Box, Typography } from '@mui/material';

const SwiperjsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Swiperjs
      </Typography>
      <Typography color="text.secondary">
        Elements / Swiperjs
      </Typography>
    </Box>
  );
};

export default SwiperjsPage;
