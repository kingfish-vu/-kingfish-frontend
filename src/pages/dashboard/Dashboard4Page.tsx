import React from 'react';
import { Box, Typography } from '@mui/material';

const Dashboard4Page: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Dashboard 4
      </Typography>
      <Typography color="text.secondary">
        Home / Dashboard 4
      </Typography>
    </Box>
  );
};

export default Dashboard4Page;
