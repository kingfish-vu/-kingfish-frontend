import React from 'react';
import { Box, Typography } from '@mui/material';

const TwoStepCoverPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Two Step Cover
      </Typography>
      <Typography color="text.secondary">
        Auth / Two Step Cover
      </Typography>
    </Box>
  );
};

export default TwoStepCoverPage;
