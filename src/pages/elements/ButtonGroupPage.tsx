import React from 'react';
import { Box, Typography } from '@mui/material';

const ButtonGroupPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Button Group
      </Typography>
      <Typography color="text.secondary">
        Elements / Button Group
      </Typography>
    </Box>
  );
};

export default ButtonGroupPage;
