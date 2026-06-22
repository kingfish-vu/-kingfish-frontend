import React from 'react';
import { Box, Typography } from '@mui/material';

const BlogPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Blog
      </Typography>
      <Typography color="text.secondary">
        Pages / Blog
      </Typography>
    </Box>
  );
};

export default BlogPage;
