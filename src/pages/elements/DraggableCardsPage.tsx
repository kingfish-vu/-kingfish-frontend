import React from 'react';
import { Box, Typography } from '@mui/material';

const DraggableCardsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Draggable Cards
      </Typography>
      <Typography color="text.secondary">
        Elements / Draggable Cards
      </Typography>
    </Box>
  );
};

export default DraggableCardsPage;
