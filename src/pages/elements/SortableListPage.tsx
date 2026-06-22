import React from 'react';
import { Box, Typography } from '@mui/material';

const SortableListPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Sortable List
      </Typography>
      <Typography color="text.secondary">
        Elements / Sortable List
      </Typography>
    </Box>
  );
};

export default SortableListPage;
