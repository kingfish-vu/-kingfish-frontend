import React from 'react';
import { Box, Typography } from '@mui/material';

const SkeletonPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Skeleton
      </Typography>
      <Typography color="text.secondary">
        Elements / Skeleton
      </Typography>
    </Box>
  );
};

export default SkeletonPage;
