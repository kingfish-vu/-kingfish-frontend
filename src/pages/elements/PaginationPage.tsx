import React from 'react';
import { Box, Typography } from '@mui/material';

const PaginationPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Pagination
      </Typography>
      <Typography color="text.secondary">
        Elements / Pagination
      </Typography>
    </Box>
  );
};

export default PaginationPage;
