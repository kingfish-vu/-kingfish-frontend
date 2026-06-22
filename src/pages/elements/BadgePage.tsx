import React from 'react';
import { Box, Typography } from '@mui/material';

const BadgePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Badge
      </Typography>
      <Typography color="text.secondary">
        Elements / Badge
      </Typography>
    </Box>
  );
};

export default BadgePage;
