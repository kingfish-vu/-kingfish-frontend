import React from 'react';
import { Box, Typography } from '@mui/material';

const Dashboard5Page: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Dashboard 5
      </Typography>
      <Typography color="text.secondary">
        Home / Dashboard 5
      </Typography>
    </Box>
  );
};

export default Dashboard5Page;
