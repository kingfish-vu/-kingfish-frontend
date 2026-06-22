import React from 'react';
import { Box, Typography } from '@mui/material';

const JobDetailPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Job Detail
      </Typography>
      <Typography color="text.secondary">
        Jobs / Detail
      </Typography>
    </Box>
  );
};

export default JobDetailPage;
