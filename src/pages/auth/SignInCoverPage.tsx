import React from 'react';
import { Box, Typography } from '@mui/material';

const SignInCoverPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Sign In Cover
      </Typography>
      <Typography color="text.secondary">
        Auth / Sign In Cover
      </Typography>
    </Box>
  );
};

export default SignInCoverPage;
