import React from 'react';
import { Box, Typography } from '@mui/material';

const CreatePasswordBasicPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Create Password
      </Typography>
      <Typography color="text.secondary">
        Auth / Create Password
      </Typography>
    </Box>
  );
};

export default CreatePasswordBasicPage;
