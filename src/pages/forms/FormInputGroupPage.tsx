import React from 'react';
import { Box, Typography } from '@mui/material';

const FormInputGroupPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Form Input Group
      </Typography>
      <Typography color="text.secondary">
        Forms / Form Input Group
      </Typography>
    </Box>
  );
};

export default FormInputGroupPage;
