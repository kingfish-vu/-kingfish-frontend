import React from 'react';
import { Box, Typography } from '@mui/material';

const RibbonsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Ribbons
      </Typography>
      <Typography color="text.secondary">
        Elements / Ribbons
      </Typography>
    </Box>
  );
};

export default RibbonsPage;
