import React from 'react';
import { Box, Typography } from '@mui/material';

const ProjectsOverviewPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Project Overview
      </Typography>
      <Typography color="text.secondary">
        Projects / Overview
      </Typography>
    </Box>
  );
};

export default ProjectsOverviewPage;
