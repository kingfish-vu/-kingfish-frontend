import React from 'react';
import { Box, Typography } from '@mui/material';

const Error404Page: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        404 Not Found
      </Typography>
      <Typography color="text.secondary">
        Error / 404
      </Typography>
    </Box>
  );
};

export default Error404Page;
