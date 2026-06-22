import React from 'react';
import { Box, Typography } from '@mui/material';

const CreatePasswordCoverPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Create Password Cover
      </Typography>
      <Typography color="text.secondary">
        Auth / Create Password Cover
      </Typography>
    </Box>
  );
};

export default CreatePasswordCoverPage;
