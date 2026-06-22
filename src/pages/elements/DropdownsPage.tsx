import React from 'react';
import { Box, Typography } from '@mui/material';

const DropdownsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Dropdowns
      </Typography>
      <Typography color="text.secondary">
        Elements / Dropdowns
      </Typography>
    </Box>
  );
};

export default DropdownsPage;
