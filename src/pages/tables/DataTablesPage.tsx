import React from 'react';
import { Box, Typography } from '@mui/material';

const DataTablesPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Data Tables
      </Typography>
      <Typography color="text.secondary">
        Tables / Data Tables
      </Typography>
    </Box>
  );
};

export default DataTablesPage;
