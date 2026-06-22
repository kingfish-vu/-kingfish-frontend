import React from 'react';
import { Box, Typography } from '@mui/material';

const FormWizardPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Form Wizard
      </Typography>
      <Typography color="text.secondary">
        Forms / Form Wizard
      </Typography>
    </Box>
  );
};

export default FormWizardPage;
