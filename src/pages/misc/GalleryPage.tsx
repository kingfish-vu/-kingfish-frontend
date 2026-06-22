import React from 'react';
import { Box, Typography } from '@mui/material';

const GalleryPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Gallery
      </Typography>
      <Typography color="text.secondary">
        Pages / Gallery
      </Typography>
    </Box>
  );
};

export default GalleryPage;
