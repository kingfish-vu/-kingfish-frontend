import React from 'react';
import { Box, Typography } from '@mui/material';

const InputNumberPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Input Number
      </Typography>
      <Typography color="text.secondary">
        Forms / Input Number
      </Typography>
    </Box>
  );
};

export default InputNumberPage;
