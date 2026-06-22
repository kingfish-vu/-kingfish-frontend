import React from 'react';
import { Box, Typography } from '@mui/material';

const IconsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Icons
      </Typography>
      <Typography color="text.secondary">
        Icons / Remix Icons
      </Typography>
    </Box>
  );
};

export default IconsPage;
