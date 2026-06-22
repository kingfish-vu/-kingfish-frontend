import React from 'react';
import { Box, Typography } from '@mui/material';

const EmptyPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Empty Page
      </Typography>
      <Typography color="text.secondary">
        Pages / Empty
      </Typography>
    </Box>
  );
};

export default EmptyPage;
