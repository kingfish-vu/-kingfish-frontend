import React from 'react';
import { Box, Typography } from '@mui/material';

const ButtonsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Buttons
      </Typography>
      <Typography color="text.secondary">
        Elements / Buttons
      </Typography>
    </Box>
  );
};

export default ButtonsPage;
