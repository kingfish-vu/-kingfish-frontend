import React from 'react';
import { Box, Typography } from '@mui/material';

const CompaniesPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        CRM Companies
      </Typography>
      <Typography color="text.secondary">
        CRM / Companies
      </Typography>
    </Box>
  );
};

export default CompaniesPage;
