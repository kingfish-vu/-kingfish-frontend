import React from 'react';
import { Box, Typography } from '@mui/material';

const AccordionsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Accordions
      </Typography>
      <Typography color="text.secondary">
        Elements / Accordions
      </Typography>
    </Box>
  );
};

export default AccordionsPage;
