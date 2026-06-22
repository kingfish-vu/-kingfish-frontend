import React from 'react';
import { Box, Typography } from '@mui/material';

const FaqsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        FAQs
      </Typography>
      <Typography color="text.secondary">
        Pages / FAQs
      </Typography>
    </Box>
  );
};

export default FaqsPage;
