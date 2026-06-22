import React from 'react';
import { Box, Typography } from '@mui/material';

const MediaPlayerPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Media Player
      </Typography>
      <Typography color="text.secondary">
        Elements / Media Player
      </Typography>
    </Box>
  );
};

export default MediaPlayerPage;
