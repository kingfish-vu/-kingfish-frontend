import React from 'react';
import { Box, Typography } from '@mui/material';

const SignUpBasicPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Sign Up
      </Typography>
      <Typography color="text.secondary">
        Auth / Sign Up
      </Typography>
    </Box>
  );
};

export default SignUpBasicPage;
