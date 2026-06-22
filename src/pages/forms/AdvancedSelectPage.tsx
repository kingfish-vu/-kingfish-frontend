import React from 'react';
import { Box, Typography } from '@mui/material';

const AdvancedSelectPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Advanced Select
      </Typography>
      <Typography color="text.secondary">
        Forms / Advanced Select
      </Typography>
    </Box>
  );
};

export default AdvancedSelectPage;
