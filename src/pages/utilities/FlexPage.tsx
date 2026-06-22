import React from 'react';
import { Box, Typography } from '@mui/material';

const FlexPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Flexbox
      </Typography>
      <Typography color="text.secondary">
        Utilities / Flex
      </Typography>
    </Box>
  );
};

export default FlexPage;
