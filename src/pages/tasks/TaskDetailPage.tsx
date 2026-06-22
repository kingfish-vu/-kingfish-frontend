import React from 'react';
import { Box, Typography } from '@mui/material';

const TaskDetailPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Task Detail
      </Typography>
      <Typography color="text.secondary">
        Tasks / Detail
      </Typography>
    </Box>
  );
};

export default TaskDetailPage;
