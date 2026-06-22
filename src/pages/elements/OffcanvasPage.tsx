import React from 'react';
import { Box, Typography } from '@mui/material';

const OffcanvasPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Offcanvas
      </Typography>
      <Typography color="text.secondary">
        Elements / Offcanvas
      </Typography>
    </Box>
  );
};

export default OffcanvasPage;
