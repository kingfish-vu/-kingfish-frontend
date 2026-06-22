import React from 'react';
import { Box, Typography } from '@mui/material';

const ObjectFitPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Object Fit
      </Typography>
      <Typography color="text.secondary">
        Elements / Object Fit
      </Typography>
    </Box>
  );
};

export default ObjectFitPage;
