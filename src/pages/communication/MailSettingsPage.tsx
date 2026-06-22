import React from 'react';
import { Box, Typography } from '@mui/material';

const MailSettingsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Mail Settings
      </Typography>
      <Typography color="text.secondary">
        Apps / Mail Settings
      </Typography>
    </Box>
  );
};

export default MailSettingsPage;
