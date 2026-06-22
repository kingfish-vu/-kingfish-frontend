import React from 'react';
import { Box, Typography } from '@mui/material';

const PasswordsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Passwords
      </Typography>
      <Typography color="text.secondary">
        Forms / Passwords
      </Typography>
    </Box>
  );
};

export default PasswordsPage;
