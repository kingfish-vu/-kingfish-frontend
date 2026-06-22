import React from 'react';
import { Box, Typography } from '@mui/material';

const FormSelectPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Form Select
      </Typography>
      <Typography color="text.secondary">
        Forms / Form Select
      </Typography>
    </Box>
  );
};

export default FormSelectPage;
