import React from 'react';
import { Box, Typography } from '@mui/material';

const JobCompanySearchPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Company Search
      </Typography>
      <Typography color="text.secondary">
        Jobs / Company Search
      </Typography>
    </Box>
  );
};

export default JobCompanySearchPage;
