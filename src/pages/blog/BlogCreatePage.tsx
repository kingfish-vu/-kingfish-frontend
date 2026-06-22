import React from 'react';
import { Box, Typography } from '@mui/material';

const BlogCreatePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Create Blog
      </Typography>
      <Typography color="text.secondary">
        Pages / Blog / Create
      </Typography>
    </Box>
  );
};

export default BlogCreatePage;
