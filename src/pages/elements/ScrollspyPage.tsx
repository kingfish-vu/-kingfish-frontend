import React from 'react';
import { Box, Typography } from '@mui/material';

const ScrollspyPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Scrollspy
      </Typography>
      <Typography color="text.secondary">
        Elements / Scrollspy
      </Typography>
    </Box>
  );
};

export default ScrollspyPage;
