import React from 'react';
import { Box, Typography } from '@mui/material';

const AvatarsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Avatars
      </Typography>
      <Typography color="text.secondary">
        Elements / Avatars
      </Typography>
    </Box>
  );
};

export default AvatarsPage;
