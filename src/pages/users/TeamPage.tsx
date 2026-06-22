import React from 'react';
import { Box, Typography } from '@mui/material';

const TeamPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Team
      </Typography>
      <Typography color="text.secondary">
        Pages / Team
      </Typography>
    </Box>
  );
};

export default TeamPage;
