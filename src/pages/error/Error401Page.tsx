import React from 'react';
import { Box, Typography } from '@mui/material';

const Error401Page: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        401 Unauthorized
      </Typography>
      <Typography color="text.secondary">
        Error / 401
      </Typography>
    </Box>
  );
};

export default Error401Page;
