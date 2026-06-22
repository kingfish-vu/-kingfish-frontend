import React from 'react';
import { Box, Typography } from '@mui/material';

const ProjectsListPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Projects List
      </Typography>
      <Typography color="text.secondary">
        Projects / List
      </Typography>
    </Box>
  );
};

export default ProjectsListPage;
