import React from 'react';
import { Box, Typography } from '@mui/material';

const ListGroupPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        List Group
      </Typography>
      <Typography color="text.secondary">
        Elements / List Group
      </Typography>
    </Box>
  );
};

export default ListGroupPage;
