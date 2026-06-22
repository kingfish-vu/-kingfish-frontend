import React from 'react';
import { Box, Typography } from '@mui/material';

const FormColorPickersPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Form Color Pickers
      </Typography>
      <Typography color="text.secondary">
        Forms / Form Color Pickers
      </Typography>
    </Box>
  );
};

export default FormColorPickersPage;
