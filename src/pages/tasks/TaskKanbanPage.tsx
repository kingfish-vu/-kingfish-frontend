import React from 'react';
import { Box, Typography } from '@mui/material';

const TaskKanbanPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Kanban Board
      </Typography>
      <Typography color="text.secondary">
        Tasks / Kanban
      </Typography>
    </Box>
  );
};

export default TaskKanbanPage;
