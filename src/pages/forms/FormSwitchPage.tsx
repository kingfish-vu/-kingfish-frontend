import React from 'react';
import { Box, Typography } from '@mui/material';

const FormSwitchPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Form Switch
      </Typography>
      <Typography color="text.secondary">
        Forms / Form Switch
      </Typography>
    </Box>
  );
};

export default FormSwitchPage;
