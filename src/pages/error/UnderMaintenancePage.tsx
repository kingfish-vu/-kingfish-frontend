import React from 'react';
import { Box, Typography } from '@mui/material';

const UnderMaintenancePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Under Maintenance
      </Typography>
      <Typography color="text.secondary">
        Status / Maintenance
      </Typography>
    </Box>
  );
};

export default UnderMaintenancePage;
