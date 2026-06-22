import React from 'react';
import { Box, Typography } from '@mui/material';

const JobSearchPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Job Search
      </Typography>
      <Typography color="text.secondary">
        Jobs / Search
      </Typography>
    </Box>
  );
};

export default JobSearchPage;
