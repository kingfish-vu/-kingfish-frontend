import React from 'react';
import { Box, Typography } from '@mui/material';

const FormLayoutPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Form Layout
      </Typography>
      <Typography color="text.secondary">
        Forms / Form Layout
      </Typography>
    </Box>
  );
};

export default FormLayoutPage;
