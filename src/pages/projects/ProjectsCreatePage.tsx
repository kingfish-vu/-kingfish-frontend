import React from 'react';
import { Box, Typography } from '@mui/material';

const ProjectsCreatePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Create Project
      </Typography>
      <Typography color="text.secondary">
        Projects / Create
      </Typography>
    </Box>
  );
};

export default ProjectsCreatePage;
