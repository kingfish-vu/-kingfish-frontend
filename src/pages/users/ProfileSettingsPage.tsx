import React from 'react';
import { Box, Typography } from '@mui/material';

const ProfileSettingsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Profile Settings
      </Typography>
      <Typography color="text.secondary">
        Pages / Profile Settings
      </Typography>
    </Box>
  );
};

export default ProfileSettingsPage;
