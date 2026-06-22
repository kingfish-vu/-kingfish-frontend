import React from 'react';
import { Box, Typography } from '@mui/material';

const FullCalendarPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Calendar
      </Typography>
      <Typography color="text.secondary">
        Apps / Calendar
      </Typography>
    </Box>
  );
};

export default FullCalendarPage;
