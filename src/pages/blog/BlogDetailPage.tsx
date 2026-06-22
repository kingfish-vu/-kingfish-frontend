import React from 'react';
import { Box, Typography } from '@mui/material';

const BlogDetailPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Blog Detail
      </Typography>
      <Typography color="text.secondary">
        Pages / Blog / Detail
      </Typography>
    </Box>
  );
};

export default BlogDetailPage;
