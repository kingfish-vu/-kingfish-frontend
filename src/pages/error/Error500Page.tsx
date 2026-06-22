import React from 'react';
import { Box, Typography } from '@mui/material';

const Error500Page: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        500 Internal Server Error
      </Typography>
      <Typography color="text.secondary">
        Error / 500
      </Typography>
    </Box>
  );
};

export default Error500Page;
