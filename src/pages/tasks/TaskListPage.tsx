import React from 'react';
import { Box, Typography } from '@mui/material';

const TaskListPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Task List
      </Typography>
      <Typography color="text.secondary">
        Tasks / List
      </Typography>
    </Box>
  );
};

export default TaskListPage;
