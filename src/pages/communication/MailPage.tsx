import React from 'react';
import { Box, Typography } from '@mui/material';

const MailPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Mail
      </Typography>
      <Typography color="text.secondary">
        Apps / Mail
      </Typography>
    </Box>
  );
};

export default MailPage;
