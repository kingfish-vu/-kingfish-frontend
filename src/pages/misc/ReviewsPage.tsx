import React from 'react';
import { Box, Typography } from '@mui/material';

const ReviewsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Reviews
      </Typography>
      <Typography color="text.secondary">
        Pages / Reviews
      </Typography>
    </Box>
  );
};

export default ReviewsPage;
