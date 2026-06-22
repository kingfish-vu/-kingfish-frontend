import React from 'react';
import { Box, Typography } from '@mui/material';

const FormFileUploadsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Form File Uploads
      </Typography>
      <Typography color="text.secondary">
        Forms / Form File Uploads
      </Typography>
    </Box>
  );
};

export default FormFileUploadsPage;
