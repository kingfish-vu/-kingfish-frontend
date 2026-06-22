import React from 'react';
import { Box, Typography } from '@mui/material';

const FormRangePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Form Range
      </Typography>
      <Typography color="text.secondary">
        Forms / Form Range
      </Typography>
    </Box>
  );
};

export default FormRangePage;
