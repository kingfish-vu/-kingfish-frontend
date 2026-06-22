import React from 'react';
import { Box, Typography } from '@mui/material';

const JobsListPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Jobs List
      </Typography>
      <Typography color="text.secondary">
        Jobs / List
      </Typography>
    </Box>
  );
};

export default JobsListPage;
