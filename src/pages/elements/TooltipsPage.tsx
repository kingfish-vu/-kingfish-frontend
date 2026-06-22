import React from 'react';
import { Box, Typography } from '@mui/material';

const TooltipsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Tooltips
      </Typography>
      <Typography color="text.secondary">
        Elements / Tooltips
      </Typography>
    </Box>
  );
};

export default TooltipsPage;
