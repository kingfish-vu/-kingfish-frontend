import React from 'react';
import { Box, Typography } from '@mui/material';

const GridTablesPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Grid Tables
      </Typography>
      <Typography color="text.secondary">
        Tables / Grid JS
      </Typography>
    </Box>
  );
};

export default GridTablesPage;
