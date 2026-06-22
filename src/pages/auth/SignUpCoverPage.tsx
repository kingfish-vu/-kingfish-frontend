import React from 'react';
import { Box, Typography } from '@mui/material';

const SignUpCoverPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Sign Up Cover
      </Typography>
      <Typography color="text.secondary">
        Auth / Sign Up Cover
      </Typography>
    </Box>
  );
};

export default SignUpCoverPage;
