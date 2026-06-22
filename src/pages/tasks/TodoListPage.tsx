import React from 'react';
import { Box, Typography } from '@mui/material';

const TodoListPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        To-Do List
      </Typography>
      <Typography color="text.secondary">
        Tasks / To-Do
      </Typography>
    </Box>
  );
};

export default TodoListPage;
