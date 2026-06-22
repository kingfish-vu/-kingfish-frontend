import React from 'react';
import { Box, Typography } from '@mui/material';

const ComingSoonPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Coming Soon
      </Typography>
      <Typography color="text.secondary">
        Status / Coming Soon
      </Typography>
    </Box>
  );
};

export default ComingSoonPage;
