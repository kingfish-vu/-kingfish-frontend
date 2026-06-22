import React from 'react';
import { Box, Typography } from '@mui/material';

const ImagesFiguresPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Images Figures
      </Typography>
      <Typography color="text.secondary">
        Elements / Images Figures
      </Typography>
    </Box>
  );
};

export default ImagesFiguresPage;
