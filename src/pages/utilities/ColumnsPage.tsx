import React from 'react';
import { Box, Typography } from '@mui/material';

const ColumnsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Columns
      </Typography>
      <Typography color="text.secondary">
        Utilities / Columns
      </Typography>
    </Box>
  );
};

export default ColumnsPage;
