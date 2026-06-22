import React from 'react';
import { Box, Typography } from '@mui/material';

const Dashboard3Page: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Dashboard 3
      </Typography>
      <Typography color="text.secondary">
        Home / Dashboard 3
      </Typography>
    </Box>
  );
};

export default Dashboard3Page;
