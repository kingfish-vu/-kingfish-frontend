import React from 'react';
import { Box, Typography } from '@mui/material';

const BreadcrumbPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Breadcrumb
      </Typography>
      <Typography color="text.secondary">
        Elements / Breadcrumb
      </Typography>
    </Box>
  );
};

export default BreadcrumbPage;
