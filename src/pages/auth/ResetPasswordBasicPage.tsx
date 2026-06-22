import React from 'react';
import { Box, Typography } from '@mui/material';

const ResetPasswordBasicPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Reset Password
      </Typography>
      <Typography color="text.secondary">
        Auth / Reset Password
      </Typography>
    </Box>
  );
};

export default ResetPasswordBasicPage;
