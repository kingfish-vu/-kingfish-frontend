import React from 'react';
import { Box, Typography } from '@mui/material';

const ModalsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Modals
      </Typography>
      <Typography color="text.secondary">
        Elements / Modals
      </Typography>
    </Box>
  );
};

export default ModalsPage;
