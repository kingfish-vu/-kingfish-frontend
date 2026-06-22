import React from 'react';
import { Box, Typography } from '@mui/material';

const LeadsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        CRM Leads
      </Typography>
      <Typography color="text.secondary">
        CRM / Leads
      </Typography>
    </Box>
  );
};

export default LeadsPage;
