import React from 'react';
import { Box, Typography } from '@mui/material';

const LockscreenBasicPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Lock Screen
      </Typography>
      <Typography color="text.secondary">
        Auth / Lock Screen
      </Typography>
    </Box>
  );
};

export default LockscreenBasicPage;
